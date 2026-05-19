import React, { useRef } from "react";
import { Upload, Download, Image as ImageIcon, ChevronDown } from "lucide-react";
import clsx from "clsx";

interface Props {
  hasImage: boolean;
  onImport: (file: File) => void;
  onExport: (format: "png" | "jpeg", scale: number) => void;
  exporting?: boolean;
}

export const Toolbar: React.FC<Props> = ({
  hasImage,
  onImport,
  onExport,
  exporting,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <header className="h-14 shrink-0 border-b border-white/[0.06] bg-ink-950/80 backdrop-blur-xl flex items-center justify-between px-4 z-30 relative">
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <div
          className="w-7 h-7 rounded-lg"
          style={{
            background:
              "conic-gradient(from 210deg at 50% 50%, #7c5cff, #22d3ee, #f472b6, #7c5cff)",
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.1)",
          }}
        />
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-semibold tracking-tight">Shotsly</span>
          <span className="text-[10px] text-white/40 uppercase tracking-[0.18em]">
            Mockups
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onImport(f);
            if (inputRef.current) inputRef.current.value = "";
          }}
        />
        <button
          onClick={() => inputRef.current?.click()}
          className="h-9 px-3.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-sm font-medium flex items-center gap-2 transition"
        >
          <Upload size={14} />
          Import
        </button>

        <div className="relative">
          <div className="flex">
            <button
              disabled={!hasImage || exporting}
              onClick={() => onExport("png", 2)}
              className={clsx(
                "h-9 pl-3.5 pr-3 rounded-l-lg text-sm font-semibold flex items-center gap-2 transition",
                hasImage
                  ? "bg-white text-ink-950 hover:bg-ink-100"
                  : "bg-white/[0.06] text-white/30 cursor-not-allowed"
              )}
            >
              <Download size={14} />
              {exporting ? "Exporting…" : "Export"}
            </button>
            <button
              disabled={!hasImage || exporting}
              onClick={() => setMenuOpen((o) => !o)}
              className={clsx(
                "h-9 px-2 rounded-r-lg text-sm font-semibold border-l border-ink-950/20 transition",
                hasImage
                  ? "bg-white text-ink-950 hover:bg-ink-100"
                  : "bg-white/[0.06] text-white/30 cursor-not-allowed"
              )}
            >
              <ChevronDown size={14} />
            </button>
          </div>
          {menuOpen && hasImage && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setMenuOpen(false)}
              />
              <div className="absolute right-0 top-11 z-20 w-56 rounded-xl border border-white/[0.08] bg-ink-950/95 backdrop-blur-xl shadow-2xl p-1.5">
                <MenuItem
                  onClick={() => {
                    onExport("png", 1);
                    setMenuOpen(false);
                  }}
                  label="PNG · 1x"
                  hint="Web"
                />
                <MenuItem
                  onClick={() => {
                    onExport("png", 2);
                    setMenuOpen(false);
                  }}
                  label="PNG · 2x"
                  hint="Retina"
                />
                <MenuItem
                  onClick={() => {
                    onExport("png", 3);
                    setMenuOpen(false);
                  }}
                  label="PNG · 3x"
                  hint="Print"
                />
                <div className="h-px bg-white/[0.06] my-1" />
                <MenuItem
                  onClick={() => {
                    onExport("jpeg", 2);
                    setMenuOpen(false);
                  }}
                  label="JPEG · 2x"
                  hint="Smaller"
                  icon={<ImageIcon size={13} />}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

const MenuItem: React.FC<{
  onClick: () => void;
  label: string;
  hint?: string;
  icon?: React.ReactNode;
}> = ({ onClick, label, hint, icon }) => (
  <button
    onClick={onClick}
    className="w-full flex items-center justify-between px-2.5 py-2 rounded-md text-sm hover:bg-white/[0.06] transition"
  >
    <span className="flex items-center gap-2 text-white/90">
      {icon}
      {label}
    </span>
    {hint && <span className="text-[11px] text-white/40">{hint}</span>}
  </button>
);
