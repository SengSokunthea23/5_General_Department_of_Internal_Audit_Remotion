# GDIA 2026 — MOC Remotion edit

Remotion project for the General Department of Internal Audit (អគ្គនាយកដ្ឋានសវនកម្មផ្ទៃក្នុង) video, MOC Assembly 2026.
Remotion 4.0.549 · React 19 · TypeScript · 1920×1080 · 25 fps.

## Setup

1. `npm install`
2. The source footage is **not in this repository** (≈4 GB). Put `GDIA_Version4.mp4` (Version 4, 2026-12-24, 427.24 s) at
   `public/footage/GDIA_Version4.mp4` (path set in `src/config/video.ts`). Content map: `GDIA_Script_2026_v4.srt`.
   `public/footage/logo-sweep-loop.webm` (MOC logo + light sweep, 250 KB) **is included in the repository**: lossless VP9 with alpha,
   200×176, one 250-frame loop (WebM because Chrome/Remotion Studio cannot play ProRes). It is a crop of `Header Logo Light Sweep.mov`; to recreate it:
   `ffmpeg -i "Header Logo Light Sweep.mov" -an -frames:v 250 -vf crop=200:176:1656:44,format=yuva420p -c:v libvpx-vp9 -lossless 1 -auto-alt-ref 0 logo-sweep-loop.webm`
3. `npm run dev` — Remotion Studio: main composition `GDIA-Broll`, plus one review composition per scene in the **Scenes** folder.

## Scripts

| Command                                                    | What it does                                                                                            |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `npm run dev`                                              | Remotion Studio                                                                                         |
| `npm run render`                                           | Full video → `out/GDIA_Final.mp4` (≈500 MB)                                                             |
| `npm run render:overlay`                                   | Graphics only, transparent → `out/MotionGraphicOverlayFinal.mov` (ProRes 4444, ≈5.6 GB) for Premiere    |
| `npm run render:overlay:2k`                                | Same overlay at 2560×1440 → `out/MotionGraphicOverlayFinal_2K.mov` (≈10 GB; use 1080p for a 1080p edit) |
| `npm run render:preview`                                   | Half-size quick render → `out/GDIA_Broll_Preview.mp4`                                                   |
| `npm run stills -- S07-Recommendations-89 GDIA-Broll@7650` | PNG stills → `renders/scenes/` (cleans its temp files when done)                                        |
| `npm run check`                                            | Typecheck + formatting check                                                                            |
| `npm run format`                                           | Format every file with Prettier                                                                         |

## Project structure

```
src/
├─ index.ts, Root.tsx          entry point and composition registry
├─ config/video.ts             source video, fps, size, duration, default volume
├─ theme/                      tokens.ts (MOC colors, gradients, type, motion) · fonts.ts
├─ data/scenes.ts              ★ every on-screen graphic: text, numbers, SRT-based times + validation
├─ compositions/               GdiaBroll (main) · ScenePreview (one scene with footage around it)
├─ scenes/                     SceneCard (background + graphic + transition) · SceneLayer
├─ components/
│  ├─ charts/                  Statistic (ring), WaffleStat, StatusTiles, GaugeStat, ColumnChart, BigNumber, …
│  ├─ cards/                   SectionTitle, InfoCard, OrgDiagram, DirectionStep
│  └─ primitives/              BrandBackground, ColumnHeader, KhmerReveal, Rich (text markup)
├─ transitions/CardTransition  globe · wave · rise · slide · push · dissolve · wipe
└─ utils/                      timecode (HH:MM:SS:FF ⇄ frames) · khmer (Khmer digits)
public/footage/                source video (not in git)
scripts/render-stills.mjs      still renderer (one shared bundle)
docs/                          creative plan, pilot review, scene & transition map
```

## Editing guide

- **Change text, numbers or timing:** edit `src/data/scenes.ts` only. Times are written as in the SRT (`"00:01:37,320"`) or as `MM:SS:FF` (`"01:53:04"`, FF = frame). `validateScenes()` stops the render if scenes overlap, a cue falls outside its card, or numbers don't add up.
- **Change colors or type sizes:** `src/theme/tokens.ts`.
- **MOC logo on cards:** off (`SHOW_LOGO_SWEEP = false` in `src/config/video.ts`) — the logo is added in Premiere.
- **Text markup:** `{text}` = MOC cyan, `[text]` = MOC red, `<text>` = call-centre azure, `\n` = line break at a word boundary.

## Claude skill

`docs/skill/moc-gdia-data-card-design/SKILL.md` describes the GDIA style and this production workflow for Claude.
To use it on another computer, copy the folder `moc-gdia-data-card-design` into `~/.claude/skills/`.

## History

The previous card system (v1) is kept in git: tag `archive/v1-cards`.
