import React, { useCallback, useEffect, useState } from "react";
import { ImagePlus } from "lucide-react";
import clsx from "clsx";

interface Props {
  onImage: (file: File) => void;
  hasImage: boolean;
  children: React.ReactNode;
}

export const Dropzone: React.FC<Props> = ({ onImage, hasImage, children }) => {
  const [over, setOver] = useState(false);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setOver(false);
      const f = Array.from(e.dataTransfer.files).find((file) =>
        file.type.startsWith("image/")
      );
      if (f) onImage(f);
    },
    [onImage]
  );

  // Paste from clipboard
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith("image/")) {
          const file = item.getAsFile();
          if (file) {
            onImage(file);
            return;
          }
        }
      }
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [onImage]);

  return (
    <div
      className="relative flex-1 min-w-0"
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={handleDrop}
    >
      {children}

      {/* Drag overlay */}
      <div
        className={clsx(
          "pointer-events-none absolute inset-4 rounded-2xl border-2 border-dashed transition-all flex items-center justify-center",
          over
            ? "border-white bg-white/[0.08] backdrop-blur-md opacity-100"
            : "border-transparent opacity-0"
        )}
      >
        <div className="text-center">
          <ImagePlus className="mx-auto mb-2" size={32} />
          <div className="text-base font-semibold">Drop image to import</div>
          <div className="text-xs text-white/60 mt-1">
            PNG, JPEG, WEBP or GIF
          </div>
        </div>
      </div>

      {/* Empty hint */}
      {!hasImage && (
        <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/10 text-[11px] text-white/70">
          Drop, paste (⌘V) or use Import to add a screenshot
        </div>
      )}
    </div>
  );
};
