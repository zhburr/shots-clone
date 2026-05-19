import React from "react";

interface Props {
  imageSrc: string | null;
  showFrame: boolean;
  cornerRadius: number;
}

const SCREEN_W = 1280;
const SCREEN_H = 800;
const BEZEL_TOP = 24;
const BEZEL_SIDE = 16;
const BEZEL_BOTTOM = 16;
const BASE_EXTRA = 14;
const BASE_PADDING_X = 80;

export const MACBOOK_PRO_SIZE = {
  framed: {
    width: SCREEN_W + BEZEL_SIDE * 2 + BASE_PADDING_X,
    height: SCREEN_H + BEZEL_TOP + BEZEL_BOTTOM + BASE_EXTRA,
  },
  bare: { width: SCREEN_W, height: SCREEN_H },
};

export const MacBookPro: React.FC<Props> = ({
  imageSrc,
  showFrame,
  cornerRadius,
}) => {
  const screenW = SCREEN_W;
  const screenH = SCREEN_H;
  const bezelTop = showFrame ? BEZEL_TOP : 0;
  const bezelSide = showFrame ? BEZEL_SIDE : 0;
  const bezelBottom = showFrame ? BEZEL_BOTTOM : 0;
  const notchHeight = 18;

  const lidW = screenW + bezelSide * 2;
  const lidH = screenH + bezelTop + bezelBottom;

  const baseExtra = showFrame ? BASE_EXTRA : 0;
  const baseW = lidW + (showFrame ? BASE_PADDING_X : 0);
  const totalW = baseW;
  const totalH = lidH + baseExtra;
  const radius = showFrame ? 14 : Math.max(0, cornerRadius);

  return (
    <div
      className="relative"
      style={{ width: totalW, height: totalH }}
    >
      {/* Lid */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-0"
        style={{
          width: lidW,
          height: lidH,
          borderRadius: 18,
          background:
            "linear-gradient(180deg, #1d2027 0%, #14171c 60%, #0f1217 100%)",
          boxShadow: showFrame
            ? "inset 0 0 0 1.5px rgba(255,255,255,0.06), 0 0 0 0.5px rgba(0,0,0,0.7)"
            : "none",
        }}
      >
        {/* Notch */}
        {showFrame && (
          <div
            className="absolute left-1/2 -translate-x-1/2 z-10"
            style={{
              top: bezelTop - notchHeight,
              width: 220,
              height: notchHeight,
              background: "#0a0c10",
              borderBottomLeftRadius: 12,
              borderBottomRightRadius: 12,
            }}
          >
            <div
              className="absolute rounded-full"
              style={{
                right: 12,
                top: "50%",
                transform: "translateY(-50%)",
                width: 6,
                height: 6,
                background:
                  "radial-gradient(circle at 30% 30%, #1f2937 0%, #050505 60%, #000 100%)",
              }}
            />
          </div>
        )}

        {/* Screen */}
        <div
          className="absolute bg-black overflow-hidden"
          style={{
            top: bezelTop,
            left: bezelSide,
            width: screenW,
            height: screenH,
            borderRadius: radius,
          }}
        >
          {imageSrc ? (
            <img
              src={imageSrc}
              alt="screenshot"
              className="w-full h-full object-cover"
              draggable={false}
            />
          ) : (
            <PlaceholderScreen />
          )}
        </div>
      </div>

      {/* Base / hinge */}
      {showFrame && (
        <>
          <div
            className="absolute left-1/2 -translate-x-1/2"
            style={{
              top: lidH,
              width: totalW,
              height: 10,
              borderBottomLeftRadius: 24,
              borderBottomRightRadius: 24,
              background:
                "linear-gradient(180deg, #2a2e36 0%, #1a1d23 60%, #0c0e12 100%)",
              boxShadow: "inset 0 -2px 4px rgba(0,0,0,0.6)",
            }}
          />
          <div
            className="absolute left-1/2 -translate-x-1/2"
            style={{
              top: lidH + 4,
              width: 140,
              height: 4,
              borderRadius: 999,
              background:
                "linear-gradient(180deg, #0a0c10 0%, #1a1d23 100%)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05)",
            }}
          />
        </>
      )}
    </div>
  );
};

const PlaceholderScreen: React.FC = () => (
  <div
    className="w-full h-full flex items-center justify-center"
    style={{
      background:
        "linear-gradient(160deg, #0f172a 0%, #1e1b4b 40%, #4c1d95 100%)",
    }}
  >
    <div className="text-center text-white/70 px-8">
      <div className="text-xs uppercase tracking-[0.25em] mb-3 opacity-60">
        MacBook Pro
      </div>
      <div className="text-3xl font-semibold mb-1">Drop a screenshot</div>
      <div className="text-base opacity-70">or paste from clipboard</div>
    </div>
  </div>
);
