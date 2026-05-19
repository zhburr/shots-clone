import React from "react";

interface Props {
  imageSrc: string | null;
  showFrame: boolean;
  cornerRadius: number;
}

const SCREEN_W = 430;
const SCREEN_H = 932;
const BEZEL = 14;

export const IPHONE_14_PRO_MAX_SIZE = {
  framed: { width: SCREEN_W + BEZEL * 2, height: SCREEN_H + BEZEL * 2 },
  bare: { width: SCREEN_W, height: SCREEN_H },
};

export const IPhone14ProMax: React.FC<Props> = ({
  imageSrc,
  showFrame,
  cornerRadius,
}) => {
  const screenW = SCREEN_W;
  const screenH = SCREEN_H;
  const bezel = showFrame ? BEZEL : 0;
  const totalW = screenW + bezel * 2;
  const totalH = screenH + bezel * 2;
  const radius = showFrame ? 68 : Math.max(0, cornerRadius);

  return (
    <div
      className="relative"
      style={{
        width: totalW,
        height: totalH,
      }}
    >
      {showFrame && (
        <>
          {/* Outer titanium frame */}
          <div
            className="absolute inset-0"
            style={{
              borderRadius: radius + bezel,
              background:
                "linear-gradient(145deg, #4b5260 0%, #2a2f3a 35%, #1a1e26 60%, #3a4150 100%)",
              boxShadow:
                "inset 0 0 0 1.5px rgba(255,255,255,0.08), inset 0 -2px 4px rgba(0,0,0,0.6), 0 0 0 0.5px rgba(0,0,0,0.7)",
            }}
          />

          {/* Side buttons */}
          <div
            className="absolute"
            style={{
              left: -2,
              top: 130,
              width: 3,
              height: 32,
              borderRadius: 2,
              background:
                "linear-gradient(90deg, #1a1e26, #3a4150 50%, #1a1e26)",
            }}
          />
          <div
            className="absolute"
            style={{
              left: -2,
              top: 200,
              width: 3,
              height: 64,
              borderRadius: 2,
              background:
                "linear-gradient(90deg, #1a1e26, #3a4150 50%, #1a1e26)",
            }}
          />
          <div
            className="absolute"
            style={{
              left: -2,
              top: 280,
              width: 3,
              height: 64,
              borderRadius: 2,
              background:
                "linear-gradient(90deg, #1a1e26, #3a4150 50%, #1a1e26)",
            }}
          />
          <div
            className="absolute"
            style={{
              right: -2,
              top: 180,
              width: 3,
              height: 96,
              borderRadius: 2,
              background:
                "linear-gradient(270deg, #1a1e26, #3a4150 50%, #1a1e26)",
            }}
          />
        </>
      )}

      {/* Screen */}
      <div
        className="absolute overflow-hidden bg-black"
        style={{
          top: bezel,
          left: bezel,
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

        {/* Dynamic Island */}
        {showFrame && (
          <div
            className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
            style={{
              top: 14,
              width: 120,
              height: 36,
              borderRadius: 999,
              background: "#000",
              boxShadow:
                "inset 0 0 0 1px rgba(255,255,255,0.06), 0 0 8px rgba(0,0,0,0.6)",
            }}
          >
            <div
              className="absolute rounded-full"
              style={{
                right: 12,
                top: "50%",
                transform: "translateY(-50%)",
                width: 10,
                height: 10,
                background:
                  "radial-gradient(circle at 30% 30%, #1f2937 0%, #050505 60%, #000 100%)",
                boxShadow: "inset 0 0 2px rgba(255,255,255,0.1)",
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

const PlaceholderScreen: React.FC = () => (
  <div
    className="w-full h-full flex items-center justify-center"
    style={{
      background:
        "linear-gradient(160deg, #1f1147 0%, #20184a 40%, #3a1a52 75%, #50204a 100%)",
    }}
  >
    <div className="text-center text-white/70 px-8">
      <div className="text-xs uppercase tracking-[0.25em] mb-3 opacity-60">
        iPhone 14 Pro Max
      </div>
      <div className="text-2xl font-semibold mb-1">Drop a screenshot</div>
      <div className="text-sm opacity-70">or paste from clipboard</div>
    </div>
  </div>
);
