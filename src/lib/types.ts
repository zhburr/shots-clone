export type DeviceId = "iphone-14-pro-max" | "macbook-pro";

export type BackgroundKind = "gradient" | "solid" | "mesh" | "image" | "transparent";

export interface BackgroundState {
  kind: BackgroundKind;
  /** Tailwind-like CSS background value */
  value: string;
  /** Optional reference for preset id */
  presetId?: string;
}

export interface FrameState {
  device: DeviceId;
  rotation: number;
  scale: number;
  positionX: number;
  positionY: number;
  cornerRadius: number;
  shadow: number;
  showFrame: boolean;
  /** Apply browser-style bar above the screen (only when frame hidden) */
  showBrowserBar: boolean;
}

export interface CanvasState {
  aspect: "auto" | "1:1" | "4:3" | "16:9" | "3:4" | "9:16";
  padding: number;
  background: BackgroundState;
  frame: FrameState;
  imageSrc: string | null;
  imageName: string | null;
}

export const DEFAULT_STATE: CanvasState = {
  aspect: "16:9",
  padding: 80,
  background: {
    kind: "gradient",
    value:
      "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)",
    presetId: "indigo-pink",
  },
  frame: {
    device: "iphone-14-pro-max",
    rotation: 0,
    scale: 1,
    positionX: 0,
    positionY: 0,
    cornerRadius: 0,
    shadow: 60,
    showFrame: true,
    showBrowserBar: false,
  },
  imageSrc: null,
  imageName: null,
};
