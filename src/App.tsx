import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toPng, toJpeg } from "html-to-image";
import { Toolbar } from "./components/Toolbar";
import { Sidebar } from "./components/Sidebar";
import { Dropzone } from "./components/Dropzone";
import { DeviceCanvas } from "./components/DeviceCanvas";
import { DEFAULT_STATE, type CanvasState } from "./lib/types";

const ASPECT_MAP: Record<CanvasState["aspect"], number | null> = {
  auto: null,
  "1:1": 1,
  "4:3": 4 / 3,
  "16:9": 16 / 9,
  "3:4": 3 / 4,
  "9:16": 9 / 16,
};

const BASE_WIDTH = 1600;

function App() {
  const [state, setState] = useState<CanvasState>(DEFAULT_STATE);
  const [exporting, setExporting] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageSize, setStageSize] = useState({ w: 0, h: 0 });

  // Compute the canvas (artboard) dimensions based on aspect ratio
  const { canvasW, canvasH } = useMemo(() => {
    const aspect = ASPECT_MAP[state.aspect];
    if (aspect == null) {
      // For "auto" we use a default 16:9 internally; aspect-free export feels uncommon
      return { canvasW: BASE_WIDTH, canvasH: Math.round(BASE_WIDTH * 9 / 16) };
    }
    const w = BASE_WIDTH;
    const h = Math.round(w / aspect);
    return { canvasW: w, canvasH: h };
  }, [state.aspect]);

  // Measure available stage area
  useEffect(() => {
    if (!stageRef.current) return;
    const el = stageRef.current;
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      setStageSize({ w: r.width, h: r.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Fit-to-screen scale (for preview only — export uses 1x of logical size)
  const previewScale = useMemo(() => {
    if (stageSize.w === 0 || stageSize.h === 0) return 0.5;
    const margin = 40;
    return Math.min(
      (stageSize.w - margin * 2) / canvasW,
      (stageSize.h - margin * 2) / canvasH,
      1
    );
  }, [stageSize, canvasW, canvasH]);

  // Import handler
  const handleImport = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setState((s) => ({
        ...s,
        imageSrc: result,
        imageName: file.name.replace(/\.[^.]+$/, ""),
      }));
    };
    reader.readAsDataURL(file);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (state.imageSrc) void handleExportRef.current?.("png", 2);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state.imageSrc]);

  const handleExportRef = useRef<
    null | ((f: "png" | "jpeg", scale: number) => void)
  >(null);

  // Export handler
  const handleExport = useCallback(
    async (format: "png" | "jpeg", scale: number) => {
      if (!canvasRef.current || !state.imageSrc) return;
      setExporting(true);
      try {
        const node = canvasRef.current;
        const opts = {
          width: canvasW,
          height: canvasH,
          pixelRatio: scale,
          cacheBust: true,
          skipFonts: true,
          style: {
            transform: "none",
          },
        };
        const dataUrl =
          format === "png"
            ? await toPng(node, opts)
            : await toJpeg(node, { ...opts, quality: 0.95 });

        const link = document.createElement("a");
        const base = state.imageName || "shotsly";
        link.download = `${base}-${canvasW * scale}x${canvasH * scale}.${format}`;
        link.href = dataUrl;
        link.click();
      } catch (err) {
        console.error("Export failed", err);
        alert("Export failed. Please try again.");
      } finally {
        setExporting(false);
      }
    },
    [canvasW, canvasH, state.imageSrc, state.imageName, state.background.kind]
  );

  useEffect(() => {
    handleExportRef.current = handleExport;
  }, [handleExport]);

  return (
    <div className="h-screen w-screen flex flex-col bg-ink-950 text-white overflow-hidden">
      <Toolbar
        hasImage={!!state.imageSrc}
        onImport={handleImport}
        onExport={handleExport}
        exporting={exporting}
      />

      <div className="flex-1 flex min-h-0">
        <Dropzone onImage={handleImport} hasImage={!!state.imageSrc}>
          <div
            ref={stageRef}
            className="relative h-full w-full overflow-hidden"
            style={{
              background:
                "radial-gradient(ellipse at top, rgba(124,92,255,0.08), transparent 60%), radial-gradient(ellipse at bottom, rgba(34,211,238,0.05), transparent 60%), #07080c",
            }}
          >
            {/* Subtle grid */}
            <div
              className="absolute inset-0 pointer-events-none opacity-40"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />

            {/* Stage — centered preview */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                style={{
                  width: canvasW,
                  height: canvasH,
                  transform: `scale(${previewScale})`,
                  transformOrigin: "center",
                  boxShadow:
                    "0 30px 80px -20px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)",
                  borderRadius: 8,
                  overflow: "hidden",
                }}
              >
                <DeviceCanvas
                  ref={canvasRef}
                  state={state}
                  width={canvasW}
                  height={canvasH}
                />
              </div>
            </div>

            {/* Dimensions badge */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-ink-950/80 backdrop-blur-md border border-white/10 text-[10px] text-white/60 font-mono">
              {canvasW} × {canvasH}
              <span className="text-white/30 mx-1.5">·</span>
              {Math.round(previewScale * 100)}%
            </div>
          </div>
        </Dropzone>

        <Sidebar state={state} setState={setState} />
      </div>
    </div>
  );
}

export default App;
