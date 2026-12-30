---
name: moc-gdia-data-card-design
description: Visual style and Remotion production workflow for the MOC General Department of Internal Audit (អគ្គនាយកដ្ឋានសវនកម្មផ្ទៃក្នុង, GDIA) videos - full-screen data cards over talking-head footage (segmented rings, waffle grids, status tiles, gauges, column charts, org diagram, chapter titles, 3-line directions) alternating light, dark and MOC-gradient backgrounds, timed to the SRT and never transitioning over the speaker's face, exported as a ProRes 4444 overlay for Premiere. Use for any GDIA / សវនកម្មផ្ទៃក្នុង video, card or graphic, and when swapping or re-timing its footage. Not for other MOC departments, which each have their own style.
---

# GDIA "data cards" style

Read `moc-institutional-motion-design` first. Its rules on the emblem, Khmer-only text, verified facts and readability apply in full.
This skill adds the GDIA look and the production rules the client set on 2026-12-09 → 12-30.

## Ours, never changed

- Colours (tokens in `src/theme/tokens.ts`): cyan `#2FC3F2`, light cyan `#3DC3EE`, deep cyan `#0B8FC4`, mist `#CFEFFB`, soft `#EAF8FD`, teal `#0B3A4A` / `#061E27`, black `#040707`, red `#ED1D24` (remaining / in progress only), track grey `#E1E7EB`, call-centre azure `#5AB2FF → #2E8BF0 → #1A66D6` (1266 only).
- Fonts: Kantumruy Pro (headlines, numbers), Noto Sans Khmer (body). Khmer digits everywhere. Whole-line reveals, never per character.
- 1920×1080, **25 fps** (the source is 25; 30/60 judder; only 50 would be clean). No 9:16, no burned-in subtitles, original audio only (×0.89 ≈ −1 dB, peak ≤ −1 dBTP).
- Speaker spelling ឡាយ សុខសៅគន្ធា; decree written as in the SRT: «អនុក្រឹត្យលេខ ២៣៨ អនក្រ.បក». No speaker lower third (the source has one).

## Cards and backgrounds

Every card is full screen over the footage; backgrounds alternate so no two neighbours look alike.

- Light (white → soft cyan, faint globe circles + wave lines): ring, waffle, columns, SOP, decree, directions.
- Dark (teal → black, seeded network dots): chapters, org diagram, status tiles, gauge.
- MOC gradient (teal → cyan mesh, drifting light): one hero number per video.
- Ring: one segment per item, neutral grey track (never pale cyan), cyan done, red remaining, % calculated from the data.
- Waffle: one tile per item; while waiting for its first cue, ghost tiles + placeholders with a shimmer ("skeleton loading") so the card never looks frozen.
- Status tiles: total / done / in progress, line icons drawing in; no % if the speaker gives none.
- Gauge: semicircle to the stated share ("ជាង ៩០%"), label in a glass button (blur, gradient stroke, pulsing dot), line-art commerce skyline bottom-left.
- Columns: true scale, gridlines every 5, labels split at word boundaries.
- Table rows under a header: one number size, fixed right-aligned column; emphasis by colour only.
- Org diagram: children start large and white like the secretariat; when a name is spoken the tag shrinks, turns cyan and moves up while the name grows in. Never show a name not spoken.
- SOP: split screen, MOC gradient left (solid-fill title, glass chips with ✓), document pages ០១–០៧ right.
- Chapter titles: index ០១–០៤ | rule | kicker + headline, dark. Short cards compress their timings.
- Directions: «ទិសដៅទី ០N», 3 lines (lead, cyan headline, SRT detail with a cyan dash), progress rail of all steps.
- No line chart unless real time-series data is supplied — never invent points.

## Motion and transitions

- Chapters rise from the bottom (spring, clamped — no overshoot gap); the footage above is blurred and dimmed from the card's first frame; a cyan line rides the edge.
- Statistic: globe-circle reveal from the chart centre. Diagrams / info: wave rise. Directions: editorial slide; card-to-card: connected push (16 f, both cards move together).
- **Never slide in or dissolve out over the speaker's face.** Detect shot changes first (`ffmpeg select='gt(scene,0.2)'`); then either be fully on screen one frame before the speaker shot (slide over the B-roll before it), cut on the footage's own shot change, hold and push into the next card, or move the exit onto B-roll.
- Numbers count up when spoken; text appears on its SRT cue. If the SRT sub-lines are evenly split (equal gaps, 80 ms apart) they lag the speech — move only the element the client says is late.
- MOC logo with light sweep: fixed top-right like a watermark, outside the card's moving layer; currently **off** (`SHOW_LOGO_SWEEP = false`) because the client places `Header Logo Light Sweep.mov` in Premiere.

## Production workflow

- All on-screen text, numbers and times live in `src/data/scenes.ts`; times as SRT `HH:MM:SS,mmm` or `MM:SS:FF` (FF = frame). `validateScenes()` stops the render on overlaps, cues outside a card, or numbers that do not add up.
- New footage version: (1) probe format/length, (2) align audio old→new every 2 s to find removed/shifted parts, (3) diff the old and new SRT line by line, (4) convert every time (`scripts/retime-v3-to-v4.py` is the model), (5) re-detect shot changes and re-check every speaker-safe transition, (6) archive the old file outside `public/`.
- Deliverables: `npm run render` (full MP4, ≈8.8 Mbit/s, JPEG 100, x264 slow, concurrency 6) and `npm run render:overlay` (graphics only, transparent, ProRes 4444 1080p → `out/MotionGraphicOverlayFinal.mov`). 1080p overlay for a 1080p edit; `render:overlay:2k` (→ `MotionGraphicOverlayFinal_2K.mov`) uses a CSS-scaled 2560×1440 composition (Remotion `--scale` cannot reach exactly 1440).
- In Premiere: V1 footage, V2 overlay, V3 logo, all from frame 0; Interpret Footage → Alpha Premultiplied if needed. The rise blur cannot be baked into an overlay — add Gaussian Blur on V1 at chapter starts.

## Pitfalls (all hit on this project)

- Remotion copies `public/` into %TEMP% on every bundle and leaves asset copies behind — keep only current footage in `public/`, clean `remotion-*` temp folders (they once filled 240 GB).
- Chrome (Studio preview) cannot play ProRes: use WebM VP9 with alpha for overlay assets.
- Long renders: start detached (Start-Process) with a log, not a time-limited background job. Concurrency 10 hit "No frame found" on a 16 GB machine.
- Google Fonts can time out; use long `timeoutInMilliseconds`.
- Files open in Premiere cannot be deleted until removed from the project.

## Reference implementation

`9_Remotion_From_All_Department/5_អគ្គនាយកដ្ឋាន_សវនកម្មផ្ទៃក្នុង_Remotion` (GitHub: SengSokunthea23/5_General_Department_of_Internal_Audit_Remotion): `src/data/scenes.ts`, `src/components/{charts,cards,primitives}/`, `src/transitions/CardTransition.tsx`, `src/compositions/` (GdiaBroll, GDIA-Overlay), `scripts/render-stills.mjs`, `scripts/retime-v3-to-v4.py`, `docs/`.
