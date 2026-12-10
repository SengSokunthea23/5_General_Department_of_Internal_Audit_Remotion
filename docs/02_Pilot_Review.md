# Phase 4 — Pilot review (2026-12-09)

## Client decisions (2026-12-09)

1. 9:16 version — **not needed**.
2. Burned-in Khmer subtitles — **no**.
3. New scenes — allowed **only if they follow the SRT script and do not disturb the timeline**.
4. Colors — **MOC palette, gradients allowed**; some elements may use brand-derived (non-logo) tones.
5. Spelling — speaker **ឡាយ សុខសៅគន្ធា**; decree reference **អ.ន.ក្រ.ប.ក**.
6. Audio — "ប្រើបាន" (usable) — to be clarified: source audio only, or add tracks from `6_Background_Sound`.

## Pilots (Remotion Studio → folder "Pilots")

| Composition            | Scene                                                    | Source time             | Cues (from v3 SRT)                                                                | Test render                                        |
| ---------------------- | -------------------------------------------------------- | ----------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------- |
| `Pilot-A-Statistic-89` | S7 Recommendations — G05 ring statistic, T3 globe reveal | 02:36.10 → 02:48.15     | 45 @ 00:02:39,165 · 40 = 89 % @ 00:02:41,262 · 5 @ 00:02:44,845                   | `renders/pilots/Pilot_A_Statistic_89.mp4` (18.2 s) |
| `Pilot-B-OrgDiagram`   | S4 Structure (new) — G10 org diagram, T5 wave reveal     | 00:01:34,680 → 01:49.10 | children @ 00:01:37,320 · dept 1 name @ 00:01:43,200 · dept 2 name @ 00:01:45,620 | `renders/pilots/Pilot_B_OrgDiagram.mp4` (20.7 s)   |

Each pilot plays 3 s of original footage before and after the card. Stills: `renders/pilots/*.png`.
The main composition `GDIA-Broll` is **unchanged**; backup of the previous source: `backups/2026-12-09_cards_v1/`.

## New files

- `src/theme/mocTheme.ts` — colors, gradients, type scale, layout, motion constants
- `src/utils/timecode.ts` — `tc()` HH:MM:SS:FF / MM:SS.FF / SRT → frames (25 fps, validated)
- `src/transitions/CardTransition.tsx` — globe + wave reveal, soft-dissolve exit, watermark hole
- `src/components/moc/` — `KhmerReveal`, `BrandBackground`, `Statistic`, `OrgDiagram`
- `src/data/scenes.ts` — data-driven scenes; every number and cue traceable to the SRT
- `src/compositions/SceneCard.tsx` — scene renderer + pilot preview

## Safeguards built in

- `Statistic` throws if completed + remaining ≠ total; the percentage is calculated, not typed.
- Org diagram shows a department's name only when it is spoken; the secretariat has no name (not stated in the source).
- Khmer is revealed by whole line, never per character; multi-line titles break only at `\n` (word boundary).
