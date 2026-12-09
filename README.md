# GDIA 2026 — MOC Remotion edit

Remotion project for the General Department of Internal Audit (អគ្គនាយកដ្ឋានសវនកម្មផ្ទៃក្នុង) video, MOC Assembly 2026.

## Setup

1. `npm install`
2. The source footage is **not in this repository** (≈4 GB). Copy `GDIA_Broll_Edit.mp4` (Version 2, 1920×1080, 25 fps, 455.28 s) into:
   - `public/` — used by Remotion Studio
   - `render-public/` — used by `scripts/render-stills.mjs` and `--public-dir=render-public` renders
3. `npm run dev` — Remotion Studio (main composition `GDIA-Broll`, one review composition per scene in the **Scenes** folder)

## Render

- Full video: `npm run render` (output in `out/`)
- Stills of chosen scenes: `node scripts/render-stills.mjs S07-Recommendations-89 S12-Calls-868@300`

## Where things live

| Path | Contents |
|---|---|
| `src/data/scenes.ts` | Every on-screen graphic: text, numbers and SRT-based times (single source of truth) |
| `src/theme/mocTheme.ts` | MOC colors, gradients, type scale, motion constants |
| `src/components/moc/` | Reusable graphics (ring, waffle, tiles, gauge, column chart, org diagram, …) |
| `src/transitions/CardTransition.tsx` | Transition library (globe, wave, rise, slide, dissolve, wipe) |
| `documentation/` | Creative plan, pilot review, scene & transition map |
| `backups/` | Previous card system (v1) |
