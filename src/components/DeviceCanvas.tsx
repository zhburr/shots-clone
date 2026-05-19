import React, { forwardRef, useMemo } from "react";
import type { CanvasState } from "../lib/types";
import {
  IPhone14ProMax,
  IPHONE_14_PRO_MAX_SIZE,
} from "./devices/IPhone14ProMax";
import { MacBookPro, MACBOOK_PRO_SIZE } from "./devices/MacBookPro";

interface Props {
  state: CanvasState;
  /** Logical render width (canvas inner width in px) */
  width: number;
  /** Logical render height (canvas inner height in px) */
  height: number;
}

export const DeviceCanvas = forwardRef<HTMLDivElement, Props>(
  ({ state, width, height }, ref) => {
    const { background, frame, padding, imageSrc } = state;

    const bgStyle = useMemo<React.CSSProperties>(() => {
      if (background.kind === "transparent") return {};
      return { background: background.value };
    }, [background]);

    // Intrinsic device size (in CSS px) before any scaling
    const deviceSize = useMemo(() => {
      const sizeMap =
        frame.device === "iphone-14-pro-max"
          ? IPHONE_14_PRO_MAX_SIZE
          : MACBOOK_PRO_SIZE;
      return frame.showFrame ? sizeMap.framed : sizeMap.bare;
    }, [frame.device, frame.showFrame]);

    // Auto-fit so the device + padding always fit inside the canvas on all sides.
    // The user's `scale` slider then acts as a multiplier on top of this fit.
    const fitScale = useMemo(() => {
      const availW = Math.max(1, width - padding * 2);
      const availH = Math.max(1, height - padding * 2);
      return Math.min(availW / deviceSize.width, availH / deviceSize.height, 1);
    }, [width, height, padding, deviceSize]);

    const finalScale = fitScale * frame.scale;

    const device =
      frame.device === "iphone-14-pro-max" ? (
        <IPhone14ProMax
          imageSrc={imageSrc}
          showFrame={frame.showFrame}
          cornerRadius={frame.cornerRadius}
        />
      ) : (
        <MacBookPro
          imageSrc={imageSrc}
          showFrame={frame.showFrame}
          cornerRadius={frame.cornerRadius}
        />
      );

    return (
      <div
        ref={ref}
        className="relative overflow-hidden select-none"
        style={{
          width,
          height,
          ...bgStyle,
        }}
      >
        {background.kind === "transparent" && (
          <div className="absolute inset-0 checker" />
        )}

        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ padding }}
        >
          <div
            style={{
              transform: `translate(${frame.positionX}px, ${frame.positionY}px) rotate(${frame.rotation}deg) scale(${finalScale})`,
              filter:
                frame.shadow > 0
                  ? `drop-shadow(0 ${Math.round(
                      frame.shadow * 0.6
                    )}px ${Math.round(
                      frame.shadow * 1.2
                    )}px rgba(0,0,0,${Math.min(
                      0.6,
                      0.15 + frame.shadow / 200
                    )}))`
                  : undefined,
              transformOrigin: "center",
              transition: "transform 120ms ease-out",
            }}
          >
            {device}
          </div>
        </div>
      </div>
    );
  }
);
DeviceCanvas.displayName = "DeviceCanvas";
