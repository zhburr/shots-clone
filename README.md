# Shotsly

A beautiful screenshot mockup generator — inspired by shots.so but focused on **iPhone 14 Pro Max** and **MacBook Pro**.

![Shotsly](public/favicon.svg)

## Features

- **Two devices** — iPhone 14 Pro Max (Dynamic Island, titanium frame) and MacBook Pro (notch + lid + hinge).
- **Beautiful backgrounds** — 12 gradient presets, 6 mesh presets, 8 solids, custom color picker, and transparent.
- **Full transform controls** — padding, scale, rotation, X/Y offset, shadow intensity, corner radius.
- **Aspect ratios** — 1:1, 4:3, 16:9, 3:4, 9:16, or auto.
- **Frameless mode** — toggle off the device chrome and just stylize the screenshot with custom corner radius.
- **Import any way you want** — file picker, drag & drop, or paste from clipboard (⌘V).
- **Export** — PNG @ 1x / 2x / 3x or JPEG @ 2x. Quick export with ⌘S.
- **Modern, dark UI** — built with Tailwind, Inter, lucide-react.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Build

```bash
npm run build
npm run preview
```

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| ⌘V / Ctrl+V | Paste image from clipboard |
| ⌘S / Ctrl+S | Export PNG @ 2x |

## Tech

- Vite + React 19 + TypeScript
- Tailwind CSS 3
- `html-to-image` for rasterizing the canvas to PNG/JPEG
- `lucide-react` for icons
