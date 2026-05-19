import React from "react";
import {
  Smartphone,
  Laptop,
  Palette,
  Sliders as SlidersIcon,
  Frame,
  RefreshCw,
} from "lucide-react";
import type { CanvasState } from "../lib/types";
import { DEFAULT_STATE } from "../lib/types";
import type { BackgroundPreset } from "../lib/backgrounds";
import {
  GRADIENT_PRESETS,
  MESH_PRESETS,
  SOLID_PRESETS,
} from "../lib/backgrounds";
import { Slider } from "./ui/Slider";
import { Section } from "./ui/Section";
import clsx from "clsx";

interface Props {
  state: CanvasState;
  setState: React.Dispatch<React.SetStateAction<CanvasState>>;
}

export const Sidebar: React.FC<Props> = ({ state, setState }) => {
  const setFrame = (patch: Partial<CanvasState["frame"]>) =>
    setState((s) => ({ ...s, frame: { ...s.frame, ...patch } }));
  const setBackground = (patch: Partial<CanvasState["background"]>) =>
    setState((s) => ({ ...s, background: { ...s.background, ...patch } }));

  return (
    <aside className="w-[320px] shrink-0 border-l border-white/[0.06] bg-ink-950/80 backdrop-blur-xl flex flex-col">
      <div className="overflow-y-auto scroll-thin flex-1">
        {/* Device */}
        <Section
          title="Device"
          icon={<Smartphone size={14} />}
          action={
            <button
              onClick={() => setState(DEFAULT_STATE)}
              className="text-[11px] text-white/40 hover:text-white/80 flex items-center gap-1"
              title="Reset"
            >
              <RefreshCw size={11} />
              Reset
            </button>
          }
        >
          <div className="grid grid-cols-2 gap-2">
            <DeviceButton
              active={state.frame.device === "iphone-14-pro-max"}
              icon={<Smartphone size={18} />}
              label="iPhone"
              sub="14 Pro Max"
              onClick={() => setFrame({ device: "iphone-14-pro-max" })}
            />
            <DeviceButton
              active={state.frame.device === "macbook-pro"}
              icon={<Laptop size={18} />}
              label="MacBook"
              sub="Pro"
              onClick={() => setFrame({ device: "macbook-pro" })}
            />
          </div>
        </Section>

        {/* Frame */}
        <Section title="Frame" icon={<Frame size={14} />}>
          <div className="flex items-center justify-between">
            <span className="text-xs text-white/70">Show device frame</span>
            <Toggle
              checked={state.frame.showFrame}
              onChange={(v) => setFrame({ showFrame: v })}
            />
          </div>
          {!state.frame.showFrame && (
            <Slider
              label="Corner radius"
              value={state.frame.cornerRadius}
              min={0}
              max={64}
              unit="px"
              onChange={(v) => setFrame({ cornerRadius: v })}
            />
          )}
          <Slider
            label="Shadow"
            value={state.frame.shadow}
            min={0}
            max={120}
            onChange={(v) => setFrame({ shadow: v })}
          />
        </Section>

        {/* Transform */}
        <Section title="Transform" icon={<SlidersIcon size={14} />}>
          <Slider
            label="Padding"
            value={state.padding}
            min={0}
            max={300}
            unit="px"
            onChange={(v) => setState((s) => ({ ...s, padding: v }))}
          />
          <Slider
            label="Scale"
            value={Math.round(state.frame.scale * 100)}
            min={20}
            max={150}
            unit="%"
            onChange={(v) => setFrame({ scale: v / 100 })}
          />
          <Slider
            label="Rotation"
            value={state.frame.rotation}
            min={-180}
            max={180}
            unit="°"
            onChange={(v) => setFrame({ rotation: v })}
          />
          <div className="grid grid-cols-2 gap-3">
            <Slider
              label="X offset"
              value={state.frame.positionX}
              min={-400}
              max={400}
              unit="px"
              onChange={(v) => setFrame({ positionX: v })}
            />
            <Slider
              label="Y offset"
              value={state.frame.positionY}
              min={-400}
              max={400}
              unit="px"
              onChange={(v) => setFrame({ positionY: v })}
            />
          </div>
        </Section>

        {/* Aspect */}
        <Section title="Aspect ratio">
          <div className="grid grid-cols-3 gap-1.5">
            {(["auto", "1:1", "4:3", "16:9", "3:4", "9:16"] as const).map(
              (a) => (
                <button
                  key={a}
                  onClick={() => setState((s) => ({ ...s, aspect: a }))}
                  className={clsx(
                    "h-9 rounded-md text-xs font-medium border transition",
                    state.aspect === a
                      ? "bg-white text-ink-950 border-white"
                      : "border-white/10 bg-white/[0.03] text-white/70 hover:bg-white/[0.08]"
                  )}
                >
                  {a}
                </button>
              )
            )}
          </div>
        </Section>

        {/* Background */}
        <Section title="Background" icon={<Palette size={14} />}>
          <div>
            <div className="text-[11px] font-medium text-white/50 mb-2">
              Gradient
            </div>
            <PresetGrid
              presets={GRADIENT_PRESETS}
              active={state.background.presetId}
              onSelect={(p) =>
                setBackground({
                  kind: p.kind,
                  value: p.value,
                  presetId: p.id,
                })
              }
            />
          </div>
          <div>
            <div className="text-[11px] font-medium text-white/50 mb-2">
              Mesh
            </div>
            <PresetGrid
              presets={MESH_PRESETS}
              active={state.background.presetId}
              onSelect={(p) =>
                setBackground({
                  kind: p.kind,
                  value: p.value,
                  presetId: p.id,
                })
              }
            />
          </div>
          <div>
            <div className="text-[11px] font-medium text-white/50 mb-2">
              Solid
            </div>
            <PresetGrid
              presets={SOLID_PRESETS}
              active={state.background.presetId}
              onSelect={(p) =>
                setBackground({
                  kind: p.kind,
                  value: p.value,
                  presetId: p.id,
                })
              }
            />
          </div>

          <div>
            <div className="text-[11px] font-medium text-white/50 mb-2">
              Custom color
            </div>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={
                  state.background.kind === "solid"
                    ? state.background.value
                    : "#000000"
                }
                onChange={(e) =>
                  setBackground({
                    kind: "solid",
                    value: e.target.value,
                    presetId: undefined,
                  })
                }
                className="w-9 h-9 rounded-md bg-transparent border border-white/10 cursor-pointer"
              />
              <button
                onClick={() =>
                  setBackground({
                    kind: "transparent",
                    value: "transparent",
                    presetId: "transparent",
                  })
                }
                className={clsx(
                  "h-9 px-3 rounded-md text-xs font-medium border transition",
                  state.background.kind === "transparent"
                    ? "bg-white text-ink-950 border-white"
                    : "border-white/10 bg-white/[0.03] text-white/80 hover:bg-white/[0.08]"
                )}
              >
                Transparent
              </button>
            </div>
          </div>
        </Section>
      </div>
    </aside>
  );
};

interface DeviceButtonProps {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  sub: string;
  onClick: () => void;
}
const DeviceButton: React.FC<DeviceButtonProps> = ({
  active,
  icon,
  label,
  sub,
  onClick,
}) => (
  <button
    onClick={onClick}
    className={clsx(
      "group relative flex flex-col items-start gap-2 rounded-xl p-3 border transition text-left",
      active
        ? "bg-white text-ink-950 border-white shadow-card"
        : "bg-white/[0.03] border-white/[0.08] text-white/80 hover:bg-white/[0.06]"
    )}
  >
    <div
      className={clsx(
        "w-8 h-8 rounded-lg flex items-center justify-center",
        active ? "bg-ink-950/10 text-ink-950" : "bg-white/[0.05] text-white/80"
      )}
    >
      {icon}
    </div>
    <div className="leading-tight">
      <div className="text-[13px] font-semibold">{label}</div>
      <div
        className={clsx(
          "text-[11px]",
          active ? "text-ink-700" : "text-white/50"
        )}
      >
        {sub}
      </div>
    </div>
  </button>
);

interface PresetGridProps {
  presets: BackgroundPreset[];
  active: string | undefined;
  onSelect: (p: BackgroundPreset) => void;
}
const PresetGrid: React.FC<PresetGridProps> = ({
  presets,
  active,
  onSelect,
}) => (
  <div className="grid grid-cols-6 gap-1.5">
    {presets.map((p) => (
      <button
        key={p.id}
        title={p.name}
        onClick={() => onSelect(p)}
        className={clsx(
          "h-9 rounded-md border transition",
          active === p.id
            ? "ring-2 ring-white border-white"
            : "border-white/10 hover:border-white/30"
        )}
        style={{ background: p.value }}
      />
    ))}
  </div>
);

const Toggle: React.FC<{
  checked: boolean;
  onChange: (v: boolean) => void;
}> = ({ checked, onChange }) => (
  <button
    onClick={() => onChange(!checked)}
    className={clsx(
      "w-9 h-5 rounded-full transition relative",
      checked ? "bg-white" : "bg-white/15"
    )}
  >
    <span
      className={clsx(
        "absolute top-0.5 h-4 w-4 rounded-full transition-all",
        checked ? "left-[18px] bg-ink-950" : "left-0.5 bg-white"
      )}
    />
  </button>
);
