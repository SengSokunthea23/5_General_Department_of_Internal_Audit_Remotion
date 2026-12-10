# GDIA 2026 — MOC Premium Remotion Edit · Creative Plan (Phase 1–3)

Project: General Department of Internal Audit (GDIA) — Annual Report 2026 & Directions 2027
Date: 2026-12-09 · Status: **PLAN — awaiting approval. No implementation has started.**

---

## 1. Phase 1 — Project inspection (verified)

| Item              | Finding                                                                                                                                   |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Node.js           | v24.18.0                                                                                                                                  |
| Remotion          | `remotion` / `@remotion/cli` / `@remotion/google-fonts` **4.0.549** (pinned, all equal)                                                   |
| React / TS        | React 19.3, TypeScript 7.0                                                                                                                |
| Not installed     | `@remotion/transitions`, `@remotion/fonts`, `@remotion/media-utils`                                                                       |
| Composition       | `GDIA-Broll`, 1920×1080, 25 fps, 11,382 frames — single footage layer + overlay cards                                                     |
| Existing overlays | 23 full-screen typographic cards in `src/data/timeline.ts` (1:49 → 6:44). Speaker lower third **disabled** at your request.               |
| Existing palette  | `src/config.ts` + `FullCard.tsx` use navy `#0A2A5E` / blue `#1460AA` — **not in the MOC logo**; to be replaced by the logo-derived theme. |
| Fonts             | Kantumruy Pro + Noto Sans Khmer, loaded from Google Fonts at render time (network-dependent).                                             |
| Render config     | H.264, CRF 18, yuv420p, JPEG frames, 2 GB OffthreadVideo cache.                                                                           |
| Not present yet   | `documentation/`, `backups/`, `renders/`, `public/logos/`, `public/fonts/`, theme files.                                                  |

## 2. Phase 2 — Source analysis (verified)

### 2.1 Footage — `public/GDIA_Broll_Edit.mp4` (Version 2)

- H.264 1920×1080, **25 fps constant** (non-drop-frame), yuv420p, ~71 Mbps · AAC 48 kHz stereo.
- Duration **455.28 s = 7:35:07 = 11,382 frames**.
- Content: bright, white, evenly lit office footage. Speaker talking-head in front of the framed official emblem; B-roll of staff at desks, meeting rooms, conference table.
- **Already burned into the source — must be preserved, no duplicates added:**
  - 00:00 – ~00:20 Opening title (emblem + "អគ្គនាយកដ្ឋានសវនកម្មផ្ទៃក្នុង" on blue skyline background).
  - ~00:20 – ~00:32 Speaker lower third (emblem + name + title).
  - Whole video: MOC emblem watermark top-right (≈ x 1756, y 102). Existing cards already cut a hole so the watermark shows through.
  - ~07:31 – 07:35 Closing end card with **5 QR codes** (Website, Facebook, Telegram, YouTube, X) + Call Center 1266. **Must remain fully visible.**
- No burned-in subtitles.

### 2.2 Audio (measured with FFmpeg EBU R128)

- Integrated **−13.7 LUFS**, LRA 3.3 LU, **true peak 0.0 dBFS** (exceeds the −1 dBTP target).
- Background music is **already mixed into the source** under the speech.

### 2.3 Official logos — `4_Adobe_After_Effect/3_MOC_Logo_Animation/1_Logo_MoC/`

| File                                           | Size                   | Use                                                                   |
| ---------------------------------------------- | ---------------------- | --------------------------------------------------------------------- |
| `…_2024_Vertical_Light_White.png`              | 3560×2569 RGBA         | light backgrounds (A)                                                 |
| `…_2024_Horizonal_White.png` / `_White_01.png` | 4567×1720 / 15767×5524 | dark backgrounds (B)                                                  |
| `…_2024_Vertical_Black.png`                    | 3560×2569              | (C)                                                                   |
| `…_2024_Vertical_Light_Blue.png`               | 3560×2569              | (D)                                                                   |
| `…_only_01.png`                                | 1843×1843              | emblem only (E)                                                       |
| `…_only_01 1.svg`                              | —                      | **not a true vector** — an SVG wrapping an embedded PNG. Use the PNG. |

### 2.4 Colors sampled from the logo PNGs (quantized; not certified)

Brief values are consistent with the files:

| Token        | Brief     | Sampled               | Verdict      |
| ------------ | --------- | --------------------- | ------------ |
| Primary Cyan | `#2FC3F2` | `#2AC0F0` / `#24C0F0` | ✔ consistent |
| Light Cyan   | `#3DC3EE` | `#3CC0EA`             | ✔ consistent |
| Primary Red  | `#ED1D24` | `#EA1824`             | ✔ consistent |
| Black        | `#040707` | `#000606`             | ✔ consistent |
| White        | `#FFFFFF` | `#FCFCFC`             | ✔            |

### 2.5 Transcript

- Your pasted timecodes are identical to `3_Adobe_Premiere_Pro/GDIA_Script_2026_v3_corrected.srt` (156 entries, 00:34.640 → 07:30.800). Both are used as the content map.
- Timecode convention confirmed: `MM:SS.FF` / `HH:MM:SS:FF`, **FF = frame at 25 fps** (e.g. 03:25.02 = 3:25.080 in the SRT). Frame = (min×60 + sec)×25 + FF.

## 3. Brand analysis & color system

The emblem is a circle: globe + ship + waves + rice wreath, in **cyan, red, black, white**. Supporting motifs (drawn separately, never touching the emblem): concentric circles (globe), smooth wave curves (ocean), horizontal travel lines (shipping), node-network (trade connectivity).

Proposed `src/theme/mocTheme.ts` (single source of all colors):

| Token       | Value            | Role                                                |
| ----------- | ---------------- | --------------------------------------------------- |
| `cyan`      | `#2FC3F2`        | primary graphics, lines, highlights, numbers        |
| `cyanLight` | `#3DC3EE`        | secondary highlights                                |
| `cyanSoft`  | `#EAF8FD`        | light panels (tint of cyan)                         |
| `red`       | `#ED1D24`        | remaining / in-progress / one accent per scene only |
| `black`     | `#040707`        | headlines on white, dark cinematic scenes           |
| `white`     | `#FFFFFF`        | backgrounds, text on dark                           |
| `grey`      | `#F2F4F5`        | neutral surfaces, dividers                          |
| `ink70`     | `#040707` @ 70 % | secondary text                                      |

Balance target (light, matches the bright footage): ~55 % white / 25 % cyan / 15 % black / ≤5 % red.

## 4. Timecode map & scene breakdown (16:9 master)

Frames at 25 fps. "Src" = untouched footage only.

| #   | Section                  | Timecode (in → out)       | Frames         | Source content (verified wording)                             | Graphic                                                                               | Status              |
| --- | ------------------------ | ------------------------- | -------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------- |
| S0  | Opening                  | 00:00:00:00 → 00:00:34:16 | 0 → 866        | Source title + source lower third                             | **none (Src)**                                                                        | keep                |
| S1  | Speaker intro            | 00:34:16 → 00:49:11       | 866 → 1236     | "ខ្ញុំបាទ ឡាយ សុខសៅគន្ធា …"                                        | none — source lower third already introduced him                                      | keep                |
| S2  | Institutional background | 00:49:11 → 01:16:05       | 1236 → 1905    | Decree **No. 238**, dated **03 Dec 2025**                     | **NEW** G06 Info card: "អនុក្រឹត្យលេខ ២៣៨ … ចុះថ្ងៃទី០៣ ខែធ្នូ ឆ្នាំ២០២៥" (~00:58:01 → 01:10:00) | proposed            |
| S3  | Vision                   | 01:16:05 → 01:34:17       | 1905 → 2367    | risk management, internal control, good governance            | optional G14 3-keyword typography                                                     | proposed (optional) |
| S4  | Structure                | 01:34:17 → 01:49:12       | 2367 → 2737    | **2 departments + 1 secretariat**; names of the 2 departments | **NEW** G10 Org diagram (secretariat name not stated → label only "លេខាធិការដ្ឋាន")     | proposed            |
| S5  | Results — title          | 01:49:12 → 01:55:10       | 2737 → 2885    | "លទ្ធផលការងារ"                                                 | G03 Section title (exists → restyle)                                                  | restyle             |
| S6  | Audit — 13 sites         | 02:21:10 → 02:27:15       | 3535 → 3690    | **១៣ សវនដ្ឋាន**                                                | G05 Statistic (exists)                                                                | restyle             |
| S7  | Recommendations 89 %     | 02:36:10 → 02:48:15       | 3910 → 4215    | **45 → 40 = 89 %, 5 remaining**                               | G05 Statistic + ring chart                                                            | restyle             |
| S8  | Legal compliance 75 %    | 03:08:00 → 03:21:15       | 4700 → 5040    | **13 units · 24 → 18 = 75 %, 6 remaining**                    | G05 Statistic + ring chart                                                            | restyle             |
| S9  | Complaints               | 03:24:15 → 03:34:15       | 5115 → 5365    | **2 cases: 1 resolved, 1 in progress**                        | G05 + status (red = in progress)                                                      | restyle             |
| S10 | SOP                      | 03:43:15 → 03:50:00       | 5590 → 5750    | **SOP — 7 key principles**                                    | G12 Process / count                                                                   | restyle             |
| S11 | Call Center title        | 03:59:06 → 04:05:10       | 5981 → 6135    | "1266"                                                        | G03 Section title                                                                     | restyle             |
| S12 | 868 calls                | 04:14:00 → 04:25:15       | 6350 → 6640    | **868 calls / 11 months, > 90 % business registration**       | G05 Statistic                                                                         | restyle             |
| S13 | Training title           | 04:38:13 → 04:43:15       | 6963 → 7090    | "ការងារបណ្តុះបណ្តាល"                                             | G03 Section title                                                                     | restyle             |
| S14 | 48 trainings             | 04:49:00 → 05:02:10       | 7225 → 7560    | **48 = 9 + 21 + 18**                                          | G05 + 3-part bar                                                                      | restyle             |
| S15 | Directions — title       | 05:02:15 → 05:06:14       | 7565 → 7664    | "ទិសដៅ … អនុវត្តបន្ត"                                             | G03 Section title                                                                     | restyle             |
| S16 | Directions 1–8           | 05:06:14 → 06:44:00       | 7664 → 10100   | 8 directions (wording in `timeline.ts`)                       | G07 Editorial timeline (numbered ០១–០៨, persistent progress rail)                     | restyle             |
| S17 | Thanks & wishes          | 06:51:16 → 07:31:00       | 10291 → 11275  | thanks + wishes                                               | **none (Src)** — speaker moment                                                       | keep                |
| S18 | Closing card             | ~07:31:00 → 07:35:07      | ~11275 → 11382 | Source QR end card                                            | **none — QR must stay clear**                                                         | keep                |

All statistics above checked against the transcript: 40/45 = 88.9 % → "89 %" ✔ · 18/24 = 75 % ✔ · 9 + 21 + 18 = 48 ✔ · 45 − 40 = 5 ✔ · 24 − 18 = 6 ✔.

Graphics deliberately **not** used in the 16:9 master because the source already has them: G01 Opening, G02 Logo reveal, G04 Lower third, G17 Closing. They will still be built as reusable components (for the 9:16 version or future department videos) if you want them.

## 5. Motion graphics plan

Library in `src/components/moc/`, every component prop-driven and themed:

| ID  | Component             | Used in              | Key motion                                                                                    |
| --- | --------------------- | -------------------- | --------------------------------------------------------------------------------------------- |
| G03 | `SectionTitle`        | S5, S11, S13, S15    | Cyan line draws L→R (14 f), headline mask-reveals behind it (18 f, ease-out)                  |
| G05 | `Statistic`           | S6–S9, S12, S14      | Number count-up (24–30 f), ring/bar fills to the exact value, red only for "remaining"        |
| G06 | `InfoCard`            | S2                   | Panel slides 40 px + fades (16 f), date pill pops (spring, ≤2 % overshoot)                    |
| G07 | `DirectionTimeline`   | S16                  | Numbered step, progress rail ០១→០៨ persists between directions                                |
| G10 | `OrgDiagram`          | S4                   | Parent node → connector lines draw → 3 child nodes stagger 6 f                                |
| G11 | `NetworkBackground`   | dark scenes          | Deterministic (seeded) node drift — existing code, recolored                                  |
| G12 | `ProcessCount`        | S10                  | 7 dots light up in sequence → "គោលការណ៍ ៧"                                                     |
| G14 | `KhmerReveal`         | all text             | Whole-word / whole-line feathered mask — **no per-character animation** (keeps Khmer shaping) |
| G16 | `SignatureTransition` | in/out of every card | see §6                                                                                        |

Timing standards: text reveal 16–22 f · card hold ≥ 3 s for reading · exit 10–14 f · easing `cubic-bezier(0.22,1,0.36,1)` in / `(0.55,0,0.75,0.2)` out.

## 6. Transition map

The footage is one continuous take, so "transitions" are the **in/out of each overlay card over the footage** (custom Remotion presentations inside `<Sequence>`; `@remotion/transitions` is not needed and will not be installed).

| Out of         | Transition                 | Direction  | Frames | Easing      | Into                              | Story link                                 |
| -------------- | -------------------------- | ---------- | ------ | ----------- | --------------------------------- | ------------------------------------------ |
| Footage        | **T1 Cyan Line Reveal**    | L→R        | 16     | ease-out    | Section title (S5, S11, S13, S15) | marks a new chapter                        |
| Section title  | **T2 Panel Wipe (white)**  | L→R        | 14     | ease-in-out | Footage                           | chapter → evidence footage                 |
| Footage        | **T3 Globe Circle Reveal** | centre-out | 18     | ease-out    | Statistic (S6–S9, S12, S14)       | circle = emblem's globe; frames the number |
| Statistic      | **T4 Soft Dissolve**       | —          | 10     | ease-in     | Footage                           | calm return to speaker                     |
| Footage        | **T5 Wave Mask**           | bottom→top | 18     | ease-out    | Info card / Org diagram (S2, S4)  | ocean wave motif                           |
| Direction n    | **T6 Editorial Slide**     | R→L        | 12     | ease-in-out | Direction n+1 (S16)               | same rail, next step                       |
| Last direction | **T4 Soft Dissolve**       | —          | 14     | ease-in     | Footage (S17)                     | hands back to the speaker for thanks       |

Red Accent Wipe is used **once only**: on the "remaining / in-progress" value inside S7–S9 (emphasis, not a scene change).

## 7. Audio plan

| Layer                      | Plan                                                                                                                                                                              |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A1 Speaker + A2 source mix | The source has voice + music already mixed, so it stays as one track. Gain **−1 dB** (×0.89) → ≈ −14.7 LUFS, peak ≈ −1 dBTP. Re-measured after the test render.                   |
| A3 Extra music             | **Not recommended** — music is already in the mix. The tracks in `6_Background_Sound` are YouTube "royalty-free / no-copyright" downloads, so usage rights are **not confirmed**. |
| A4 SFX                     | Only if you supply licensed files. Placement: soft whoosh on T1/T3 at −28 dB relative.                                                                                            |

## 8. Architecture changes (adapting, not rebuilding)

```
backups/2026-12-09_cards_v1/    ← full copy of src/ before any change
public/logos/                   ← copies of the 5 official PNGs (originals untouched)
public/fonts/                   ← local Kantumruy Pro + Noto Sans Khmer (no network at render)
src/theme/  mocTheme.ts · typography.ts · layout.ts
src/utils/  timecode.ts (HH:MM:SS:FF ⇄ frames, 25 fps, validation) · animation.ts
src/components/moc/   G03 G05 G06 G07 G10 G11 G12 G14 G16 (+ G01 G02 G04 G17 G15 on request)
src/transitions/      CyanReveal · PanelWipe · GlobeReveal · WaveReveal · EditorialSlide
src/data/   scenes.ts (id, start/end timecode, component, props, transitionIn/Out) · statistics.ts
src/compositions/  MOC_Premium_16x9.tsx  (+ MOC_Premium_9x16.tsx if approved)
```

Studio controls (Zod schema props): overlays on/off, volume, animation speed multiplier, per-scene enable.

## 9. Phase 4 — Proposed pilots

1. **Pilot A — S7 "89 %" Statistic** (G05 + T3 Globe Reveal + red "remaining 5").
2. **Pilot B — S4 Org Diagram** (G10 + T5 Wave Mask) — new scene, shows the full-screen layout system.

Delivered as Studio preview + 3 rendered still frames + a short test render of each scene.

## 10. Open decisions (need your answer)

1. **9:16 version** — needed? (Requires a separate reframed composition; speaker is centred so reframing is feasible.)
2. **Khmer subtitles (G15)** burned in from the v3 SRT — yes / no?
3. **New scenes S2 (decree card), S3 (vision), S4 (org chart)** — add them?
4. **Dark scenes** — switch the current navy background to MOC black `#040707` + cyan network (brand-correct), or keep navy?
5. **Spelling to confirm** (I will not change official text on my own):
   - Speaker name — SRT: "ឡាយ សុខសៅគន្ធា"; project data: "ឡាយ សុខសៅរ៍គន្ធា".
   - Decree reference — SRT: "២៣៨ អនក្របក"; usual official form is "អនក្រ.បក" — please confirm.
6. **Music / SFX** — keep source audio only (recommended), or supply licensed files?
