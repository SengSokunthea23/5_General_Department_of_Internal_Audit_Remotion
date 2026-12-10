# Phase 5 — Scene map & transition map (v2, 2026-12-09)

Main composition `GDIA-Broll` (1920×1080, 25 fps, 11,382 f). Data: `src/data/scenes.ts`.
Every scene can be reviewed alone in Remotion Studio → folder **Scenes** (3 s of footage before/after).
Audio: original source only, ×0.89 (−1 dB) — source true peak 0.0 dBFS.

## Scenes

| #   | Id                       | In → out (source time)          | Frames       | Type                                  | Transition in / out        | SRT cues used                                             |
| --- | ------------------------ | ------------------------------- | ------------ | ------------------------------------- | -------------------------- | --------------------------------------------------------- |
| S2  | `S02-Decree` **new**     | 00:01:04,588 → 01:15.20         | 1615 → 1895  | G06 Info card (light)                 | Wave / dissolve            | date 00:01:08,922 · body 00:01:11,400                     |
| S4  | `S04-Structure` **new**  | 00:01:34,680 → 01:49.10         | 2367 → 2735  | G10 Org diagram (dark)                | Wave / dissolve            | 00:01:37,320 · 00:01:43,200 · 00:01:45,620                |
| S5  | `S05-Chapter-Results`    | 01:49.12 → 01:55.10             | 2737 → 2885  | G03 Chapter ០១ (dark)                 | Rise from bottom / wipe    | —                                                         |
| S6  | `S06-Audit-13`           | 02:21.10 → **02:29.10**         | 3535 → 3735  | G05c Big number — MOC gradient        | Globe / dissolve           | period 00:02:22,880 · **១៣ at 00:02:26,208**              |
| S7  | `S07-Recommendations-89` | 02:36.10 → 02:48.15             | 3910 → 4215  | G05 Ring 45 seg.                      | Globe / dissolve           | 00:02:39,165 · 00:02:41,262 · 00:02:44,845                |
| S8  | `S08-Compliance-75`      | 03:08.00 → 03:21.15             | 4700 → 5040  | G05d Waffle grid 24 tiles             | Editorial slide / dissolve | 00:03:10,595 · 00:03:11,769 · 00:03:14,946 · 00:03:17,777 |
| S9  | `S09-Complaints`         | 03:24.15 → 03:34.15             | 5115 → 5365  | G06b Status tiles (dark), no %        | Wave / dissolve            | 00:03:25,080 · 00:03:26,671 · 00:03:29,352 · 00:03:32,283 |
| S10 | `S10-SOP-7`              | **00:03:40,344** → **03:51.00** | 5509 → 5775  | G12b Process line ០១–០៧               | Globe / dissolve           | 00:03:43,461 · 00:03:45,232 · 00:03:47,570                |
| S11 | `S11-Chapter-1266`       | 03:59.06 → 04:05.10             | 5981 → 6135  | G03 Chapter ០២                        | Rise from bottom / wipe    | ១២៦៦ at 00:04:03,612                                      |
| S12 | `S12-Calls-868`          | 04:14.00 → 04:25.15             | 6350 → 6640  | G05e Number + semicircle gauge (dark) | Globe / dissolve           | 00:04:15,823 · 00:04:20,646 · 00:04:23,852                |
| S13 | `S13-Chapter-Training`   | 04:38.13 → 04:43.15             | 6963 → 7090  | G03 Chapter ០៣                        | Rise from bottom / wipe    | 00:04:40,987                                              |
| S14 | `S14-Training-48`        | 04:49.00 → 05:02.10             | 7225 → 7560  | G05f Column chart 9/21/18             | Wave / dissolve            | 00:04:52,358 · 00:04:54,920 · 00:04:57,520 · 00:04:59,640 |
| S15 | `S15-Chapter-Directions` | 05:02.15 → 05:06.14             | 7565 → 7664  | G03 Chapter ០៤                        | Rise from bottom / wipe    | —                                                         |
| S16 | `S16-Direction-1…8`      | 05:06.14 … 06:44.00             | 7664 … 10100 | G07 Step + rail                       | Editorial slide / dissolve | v1 times (unchanged)                                      |

Bold = changed from v1:

- **S6** — v1 showed «១៣» at 2:22.22, but the SRT says it is spoken at **00:02:26,208**; the card now reveals it then and ends at 2:29.10 (before the 02:29.10 → 02:36.10 footage; the next sentence starts at 00:02:27,800).
- **S10** — starts when "ស្តង់ដារនីតិវិធីប្រតិបត្តិ" is spoken (00:03:40,344) and holds to 03:51.00 so "៧" is readable (spoken at 03:47.57).

Untouched source sections: 00:00–00:34 (source title + lower third), 06:44 → end (thanks, wishes, QR end card).

## Visual variety (client request 2026-12-09)

Light ring (S7) · MOC-gradient big number (S6) · light waffle (S8) · dark tiles (S9) · light process line (S10) · dark gauge (S12) · light column chart (S14).
No line chart: the source gives totals only, no time series — a line would require invented data points.

## Transition map

| Out of        | Transition                     | Direction                     | Frames | Easing                            | Into                      | Why                                             |
| ------------- | ------------------------------ | ----------------------------- | ------ | --------------------------------- | ------------------------- | ----------------------------------------------- |
| Footage       | Rise (spring) + cyan edge line | bottom → top                  | ≈20    | spring, no overshoot past the top | Chapter title             | marks a new chapter (client request 2026-12-09) |
| Chapter title | Panel wipe                     | L→R                           | 14     | in-out                            | Footage                   | chapter → evidence                              |
| Footage       | Globe circle reveal            | from the ring / number centre | 18     | ease-out                          | Statistic / hero          | circle = emblem's globe, frames the number      |
| Footage       | Wave rise                      | bottom → top                  | 18     | ease-out                          | Info card / diagram / SOP | emblem's ocean                                  |
| Footage       | Editorial slide                | R→L                           | 18     | ease-out                          | Direction n               | same rail on every step                         |
| Any card      | Soft dissolve                  | —                             | 10     | ease-in                           | Footage                   | calm return to the speaker                      |

## Verification checklist (automatic, at load time)

- `validateScenes()`: unique ids, no overlaps, all scenes inside 0–11,382, every cue inside its card.
- `Statistic`: completed + remaining = total; percentage calculated (89 %, 75 %); complaints show no %.
- `HeroNumber`: breakdown 9 + 21 + 18 = 48.

## Client timing changes (2026-12-10) — these override the table above

Format MM:SS:FF (FF = frame @ 25 fps).

| Scene          | Before              | Now                                                                        |
| -------------- | ------------------- | -------------------------------------------------------------------------- |
| S4 Org diagram | 01:34:17 → 01:49:10 | **01:34:08 → 01:49:02**                                                    |
| S5 Chapter ០១  | 01:49:12 → 01:55:10 | **01:53:04 → 01:55:08**                                                    |
| S6 ១៣ សវនដ្ឋាន  | 02:21:10 → 02:29:10 | 02:21:10 → **02:29:12**                                                    |
| S7 ៨៩%         | 02:36:10 → 02:48:15 | 02:36:10 → **02:49:05**                                                    |
| S8 ៧៥%         | 03:08:00 → 03:21:15 | **03:07:18 → 03:22:00**                                                    |
| S9 Complaints  | 03:24:15 → 03:34:15 | **03:25:04 → 03:35:00**                                                    |
| S11 Chapter ០២ | 03:59:06 → 04:05:10 | **04:00:21 → 04:05:19**                                                    |
| S12 ៨៦៨        | 04:14:00 → 04:25:15 | 04:14:00 → **04:26:15**                                                    |
| S13 Chapter ០៣ | 04:38:13 → 04:43:15 | **04:40:24 → 04:43:22**                                                    |
| S14 ៤៨         | 04:49:00 → 05:02:10 | **04:50:13 → 05:02:12**                                                    |
| S15 Chapter ០៤ | 05:02:15 → 05:06:14 | **05:04:02 → 05:06:14**, exits with a **connected push** into Direction ០១ |

- **Connected push (S15 → Direction ០១):** chapter ០៤ slides out to the left while Direction ០១ slides in from the right over the same 16 frames (`PUSH_FRAMES`, ease-in-out). Direction ០១ therefore starts 16 frames early (05:05:23) and is fully on screen at 05:06:14. `validateScenes()` allows this overlap only for a push pair of exactly `PUSH_FRAMES`.
- **Short chapter cards** (S5 = 54 f, S13 = 73 f, S15 = 62 f) compress their text timings in proportion to the card length, so every line is read before the exit.
- **S9:** the "ឆ្នាំ ២០២៦" cue (00:03:25,080) is now 2 frames before the card starts, so it shows immediately. Cues are clamped to the card start.
