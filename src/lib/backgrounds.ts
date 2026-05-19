import type { BackgroundState } from "./types";

export interface BackgroundPreset {
  id: string;
  name: string;
  value: string;
  kind: BackgroundState["kind"];
}

export const GRADIENT_PRESETS: BackgroundPreset[] = [
  {
    id: "indigo-pink",
    name: "Indigo Pink",
    kind: "gradient",
    value: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)",
  },
  {
    id: "sunset",
    name: "Sunset",
    kind: "gradient",
    value: "linear-gradient(135deg, #ff7e5f 0%, #feb47b 100%)",
  },
  {
    id: "ocean",
    name: "Ocean",
    kind: "gradient",
    value: "linear-gradient(135deg, #2193b0 0%, #6dd5ed 100%)",
  },
  {
    id: "lush",
    name: "Lush",
    kind: "gradient",
    value: "linear-gradient(135deg, #56ab2f 0%, #a8e063 100%)",
  },
  {
    id: "mango",
    name: "Mango",
    kind: "gradient",
    value: "linear-gradient(135deg, #FFE259 0%, #FFA751 100%)",
  },
  {
    id: "purple-bliss",
    name: "Purple Bliss",
    kind: "gradient",
    value: "linear-gradient(135deg, #360033 0%, #0b8793 100%)",
  },
  {
    id: "candy",
    name: "Candy",
    kind: "gradient",
    value: "linear-gradient(135deg, #ff9a9e 0%, #fad0c4 99%, #fad0c4 100%)",
  },
  {
    id: "midnight",
    name: "Midnight",
    kind: "gradient",
    value: "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
  },
  {
    id: "peach",
    name: "Peach",
    kind: "gradient",
    value: "linear-gradient(135deg, #ed4264 0%, #ffedbc 100%)",
  },
  {
    id: "violet-dream",
    name: "Violet Dream",
    kind: "gradient",
    value: "linear-gradient(135deg, #b06ab3 0%, #4568dc 100%)",
  },
  {
    id: "lavender",
    name: "Lavender",
    kind: "gradient",
    value: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
  },
  {
    id: "fire",
    name: "Fire",
    kind: "gradient",
    value: "linear-gradient(135deg, #ff512f 0%, #f09819 100%)",
  },
];

export const MESH_PRESETS: BackgroundPreset[] = [
  {
    id: "mesh-aurora",
    name: "Aurora",
    kind: "mesh",
    value: [
      "radial-gradient(at 20% 20%, #7c3aed 0px, transparent 50%)",
      "radial-gradient(at 80% 0%, #06b6d4 0px, transparent 50%)",
      "radial-gradient(at 0% 80%, #f43f5e 0px, transparent 50%)",
      "radial-gradient(at 80% 80%, #f59e0b 0px, transparent 50%)",
      "#0b1020",
    ].join(", "),
  },
  {
    id: "mesh-rose",
    name: "Rose",
    kind: "mesh",
    value: [
      "radial-gradient(at 10% 20%, #fb7185 0px, transparent 50%)",
      "radial-gradient(at 70% 10%, #f472b6 0px, transparent 50%)",
      "radial-gradient(at 80% 70%, #a78bfa 0px, transparent 50%)",
      "radial-gradient(at 10% 90%, #f9a8d4 0px, transparent 50%)",
      "#1a0b1f",
    ].join(", "),
  },
  {
    id: "mesh-cyber",
    name: "Cyber",
    kind: "mesh",
    value: [
      "radial-gradient(at 20% 10%, #22d3ee 0px, transparent 50%)",
      "radial-gradient(at 80% 20%, #0ea5e9 0px, transparent 50%)",
      "radial-gradient(at 60% 80%, #6366f1 0px, transparent 50%)",
      "radial-gradient(at 10% 80%, #14b8a6 0px, transparent 50%)",
      "#050912",
    ].join(", "),
  },
  {
    id: "mesh-mint",
    name: "Mint",
    kind: "mesh",
    value: [
      "radial-gradient(at 20% 30%, #34d399 0px, transparent 50%)",
      "radial-gradient(at 70% 20%, #a7f3d0 0px, transparent 50%)",
      "radial-gradient(at 80% 90%, #10b981 0px, transparent 50%)",
      "radial-gradient(at 10% 90%, #6ee7b7 0px, transparent 50%)",
      "#031712",
    ].join(", "),
  },
  {
    id: "mesh-honey",
    name: "Honey",
    kind: "mesh",
    value: [
      "radial-gradient(at 20% 10%, #fde047 0px, transparent 50%)",
      "radial-gradient(at 80% 20%, #f59e0b 0px, transparent 50%)",
      "radial-gradient(at 70% 80%, #ef4444 0px, transparent 50%)",
      "radial-gradient(at 10% 70%, #fb923c 0px, transparent 50%)",
      "#1a0f02",
    ].join(", "),
  },
  {
    id: "mesh-noir",
    name: "Noir",
    kind: "mesh",
    value: [
      "radial-gradient(at 20% 20%, #1f2937 0px, transparent 50%)",
      "radial-gradient(at 80% 10%, #374151 0px, transparent 50%)",
      "radial-gradient(at 70% 80%, #111827 0px, transparent 50%)",
      "radial-gradient(at 0% 80%, #4b5563 0px, transparent 50%)",
      "#020306",
    ].join(", "),
  },
];

export const SOLID_PRESETS: BackgroundPreset[] = [
  { id: "solid-black", name: "Black", kind: "solid", value: "#0a0c12" },
  { id: "solid-white", name: "White", kind: "solid", value: "#ffffff" },
  { id: "solid-graphite", name: "Graphite", kind: "solid", value: "#1f2937" },
  { id: "solid-indigo", name: "Indigo", kind: "solid", value: "#4f46e5" },
  { id: "solid-rose", name: "Rose", kind: "solid", value: "#e11d48" },
  { id: "solid-emerald", name: "Emerald", kind: "solid", value: "#059669" },
  { id: "solid-amber", name: "Amber", kind: "solid", value: "#f59e0b" },
  { id: "solid-sky", name: "Sky", kind: "solid", value: "#0ea5e9" },
];
