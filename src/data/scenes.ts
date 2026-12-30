/**
 * DATA-DRIVEN SCENES — single source of truth for every on-screen graphic in GDIA-Broll.
 *
 * Content map: 5_All_File_From_Department/5_អគ្គនាយកដ្ឋាន_សវនកម្មផ្ទៃក្នុង/ខ្លឹមសារទាំងមូល/GDIA_Script_2026_v4.srt
 * (matches public/footage/GDIA_Version4.mp4). All times were converted from the Version 3 timeline on 2026-12-24
 * with scripts/retime-v3-to-v4.py; "client timing 2026-12-10" notes refer to the same moments, now on the v4 timeline.
 * Times are written as they appear in the SRT ("HH:MM:SS,mmm") or in the project's "MM:SS.FF"
 * convention (FF = frame @ 25 fps) and converted with tc(). Cue times are stored RELATIVE to the
 * scene start. validateScenes() runs at load time and stops the render if anything overlaps.
 *
 * Text markup: {cyan}  [red]  <azure>  "\n" = line break at a word boundary.
 */
import type { BackgroundVariant } from "../components/primitives/BrandBackground";
import type { DirectionData } from "../components/cards/DirectionStep";
import type { HeroData } from "../components/charts/HeroNumber";
import type { InfoData } from "../components/cards/InfoCard";
import type { OrgData } from "../components/cards/OrgDiagram";
import type { ProcessData } from "../components/charts/ProcessCount";
import type { SectionData } from "../components/cards/SectionTitle";
import type { StatisticData } from "../components/charts/Statistic";
import { DURATION_IN_FRAMES } from "../config/video";
import { PUSH_FRAMES, type TransitionIn, type TransitionOut } from "../transitions/CardTransition";
import { MOTION } from "../theme/tokens";
import { tc } from "../utils/timecode";

type Base = {
  id: string; // ASCII, used as Remotion composition id
  from: number;
  to: number;
  background: BackgroundVariant;
  transitionIn: TransitionIn;
  transitionOut?: TransitionOut;
};
/**
 * Scene kinds (component library, src/components/{cards,charts}):
 *  section → SectionTitle   statistic → Statistic (ring)   waffle → WaffleStat   tiles → StatusTiles
 *  hero → HeroNumber        bignumber → BigNumber          gauge → GaugeStat     columns → ColumnChart
 *  info → InfoCard          org → OrgDiagram               process → ProcessCount  processline → ProcessLine
 *  processsplit → ProcessSplit
 *  direction → DirectionStep
 */
export type Scene =
  | (Base & { kind: "section"; data: SectionData })
  | (Base & { kind: "statistic" | "waffle" | "tiles"; data: StatisticData })
  | (Base & { kind: "hero" | "bignumber" | "gauge" | "columns"; data: HeroData })
  | (Base & { kind: "info"; data: InfoData })
  | (Base & { kind: "org"; data: OrgData })
  | (Base & { kind: "process" | "processline" | "processsplit"; data: ProcessData })
  | (Base & { kind: "direction"; data: DirectionData });

/** cue relative to a scene start; a cue spoken just before the card starts shows immediately (0) */
const at = (from: number, code: string) => Math.max(0, tc(code) - from);

const CHAPTER_IN: TransitionIn = { type: "rise" }; // client 2026-12-09: chapters pop up from the bottom
const STAT_IN: TransitionIn = { type: "globe", cx: 560, cy: 560 };

// ── S2 · Legal basis — 00:01:04,588 → 01:15.20 ─────────────────────────────────
const S2 = tc("00:00:55,548"); // "ត្រូវបានបង្កើតឡើងតាមរយៈអនុក្រឹត្យលេខ ២៣៨ អនក្រ.បក"
const S2_DECREE: Scene = {
  id: "S02-Decree",
  kind: "info",
  from: S2,
  to: tc("01:06:16"), // speech moves on at 00:01:16,200
  background: "light",
  transitionIn: { type: "wave" },
  data: {
    label: "បង្កើតឡើងតាមរយៈ",
    headline: "អនុក្រឹត្យលេខ {២៣៨}\nអនក្រ.បក", // client 2026-12-30: written as in the SRT (was អ.ន.ក្រ.ប.ក)
    pill: { text: "ចុះថ្ងៃទី០៣ ខែធ្នូ ឆ្នាំ២០២៥", at: at(S2, "00:00:59,882") },
    body: { text: "ស្តីពីការរៀបចំ និងការប្រព្រឹត្តទៅរបស់ក្រសួងពាណិជ្ជកម្ម", at: at(S2, "00:01:02,360") },
  },
};

// ── S4 · Structure — 00:01:34,680 → 01:49.10 ───────────────────────────────────
const S4 = tc("01:25:04"); // client timing 2026-12-10
const S4_STRUCTURE: Scene = {
  id: "S04-Structure",
  kind: "org",
  from: S4,
  to: tc("01:39:23"), // client timing 2026-12-10
  background: "dark",
  transitionIn: { type: "wave" },
  data: {
    parent: "អគ្គនាយកដ្ឋានសវនកម្មផ្ទៃក្នុង",
    summary: "នាយកដ្ឋានក្រោមចំណុះ {២} និង លេខាធិការដ្ឋាន {១}", // 00:01:37,320
    summaryAt: at(S4, "00:01:28,160"),
    childrenAt: at(S4, "00:01:28,160"),
    children: [
      { tag: "នាយកដ្ឋានទី ១", name: ["នាយកដ្ឋានសវនកម្មផ្ទៃក្នុង"], nameAt: at(S4, "00:01:34,040") },
      { tag: "នាយកដ្ឋានទី ២", name: ["នាយកដ្ឋានទទួលពាក្យបណ្តឹង", "និងដោះស្រាយវិវាទ"], nameAt: at(S4, "00:01:36,460") },
      { tag: "លេខាធិការដ្ឋាន", secondary: true }, // name not stated in the source
    ],
  },
};

// ── S5 · Chapter 01 Results — 01:49.12 → 01:55.10 ──────────────────────────────
const S5_RESULTS: Scene = {
  id: "S05-Chapter-Results",
  kind: "section",
  from: tc("01:44:00"), // client timing 2026-12-10
  to: tc("01:46:04"),
  background: "dark",
  transitionIn: CHAPTER_IN,
  transitionOut: "wipe",
  data: {
    index: "០១",
    kicker: { text: "សកម្មភាព និងលទ្ធផល" },
    headline: { text: "{ការងារដែលសម្រេចបាន}" },
    pill: { text: "ឆ្នាំ ២០២៦" },
  },
};

// ── S6 · 13 audit sites — 02:21.10 → 02:29.10 ──────────────────────────────────
const S6 = tc("02:12:06");
const S6_AUDIT: Scene = {
  id: "S06-Audit-13",
  kind: "bignumber",
  from: S6,
  to: tc("02:20:08"), // client timing 2026-12-10 (number spoken at 00:02:26,208)
  background: "gradient",
  transitionIn: { type: "globe", cx: 960, cy: 700 },
  data: {
    title: "ការចុះសវនកម្មលើ\nប្រព័ន្ធគ្រប់គ្រងផ្ទៃក្នុង",
    period: { text: "ប្រតិបត្តិការឆ្នាំ២០២៥ និងបណ្តាឆ្នាំពាក់ព័ន្ធ", at: at(S6, "00:02:13,720") },
    value: 13,
    unit: "សវនដ្ឋាន",
    valueAt: at(S6, "00:02:17,048"), // "សរុបចំនួន ១៣សវនដ្ឋាន។"
  },
};

// ── S7 · Recommendations 89 % — 02:36.10 → 02:48.15 ────────────────────────────
const S7 = tc("02:27:06");
const S7_RECOMMENDATIONS: Scene = {
  id: "S07-Recommendations-89",
  kind: "statistic",
  from: S7,
  to: tc("02:40:01"), // client timing 2026-12-10
  background: "light",
  transitionIn: STAT_IN,
  data: {
    title: "ការកែលម្អតាមអនុសាសន៍\nសវនកម្មគ្រាមុន",
    period: { text: "ការិយបរិច្ឆេទ ២០២៤ និងបណ្តាឆ្នាំពាក់ព័ន្ធ" }, // 00:02:35,320
    total: { label: "អនុសាសន៍សរុប", value: 45 }, // 00:02:39,165
    done: { label: "អនុវត្តពេញលេញ", value: 40 }, // 00:02:41,262 "... ៤០អនុសាសន៍ ស្មើនឹង៨៩%"
    remaining: { label: "បន្តកែលម្អបន្ថែម", value: 5 }, // 00:02:44,845
    cues: { total: at(S7, "00:02:30,005"), done: at(S7, "00:02:32,102"), remaining: at(S7, "00:02:35,685") },
  },
};

// ── S8 · Legal compliance 75 % — 03:08.00 → 03:21.15 ───────────────────────────
const S8 = tc("02:58:14"); // client timing 2026-12-10
const S8_COMPLIANCE: Scene = {
  id: "S08-Compliance-75",
  kind: "waffle",
  from: S8,
  to: tc("03:12:21"),
  background: "light",
  transitionIn: { type: "slide" },
  data: {
    title: "ការតាមដានការអនុវត្តច្បាប់\nនិងលិខិតបទដ្ឋានគតិយុត្ត",
    // client 2026-12-10: "លើ ១៣ អង្គភាព" appears right after the card starts (the SRT cue 00:03:10,595 was late);
    // all other elements keep their SRT cues
    period: { text: "លើ ១៣ អង្គភាព", at: 10 },
    total: { label: "អនុសាសន៍សរុប", value: 24 },
    done: { label: "អនុវត្តពេញលេញ", value: 18 }, // "... ស្មើនឹង៧៥%"
    remaining: { label: "បន្តអនុវត្តកែលម្អបន្ថែម", value: 6 },
    // client 2026-12-10: start at 03:11:00 and run continuously (tiles appear ≈30 f → cyan fill ≈32 f → red)
    cues: { total: at(S8, "03:01:21"), done: at(S8, "03:01:21") + 32, remaining: at(S8, "03:01:21") + 62 },
  },
};

// ── S9 · Complaints — 03:24.15 → 03:34.15 ──────────────────────────────────────
const S9 = tc("03:16:00"); // client timing 2026-12-10
const S9_COMPLAINTS: Scene = {
  id: "S09-Complaints",
  kind: "tiles",
  from: S9,
  to: tc("03:25:21"),
  background: "dark",
  transitionIn: { type: "wave" },
  data: {
    title: "ការទទួល និងដោះស្រាយ\nពាក្យបណ្តឹង",
    period: { text: "ឆ្នាំ ២០២៦", at: at(S9, "00:03:15,920") },
    total: { label: "ករណីបណ្តឹង", value: 2 }, // 00:03:26,671
    done: { label: "ដោះស្រាយបញ្ចប់ជាស្ថាពរ", value: 1 }, // 00:03:29,352
    remaining: { label: "កំពុងដោះស្រាយ", value: 1 }, // 00:03:32,283
    showPercent: false, // the speaker gives no percentage
    cues: { total: at(S9, "00:03:17,511"), done: at(S9, "00:03:20,192"), remaining: at(S9, "00:03:23,123") },
  },
};

// ── S10 · SOP — 00:03:40,344 → 03:51.00 ────────────────────────────────────────
const S10 = tc("00:03:31,184"); // "បានរៀបចំនូវឯកសារជាស្តង់ដារនីតិវិធីប្រតិបត្តិ"
const S10_SOP: Scene = {
  id: "S10-SOP-7",
  kind: "processsplit", // client 2026-12-10: new style (split screen + document pages)
  from: S10,
  // v4 (2026-12-24): the passage after this card was removed; the video cuts at 03:41:00 (speaker before and after),
  // so the card ends with a straight cut on that edit instead of dissolving over the speaker
  to: tc("03:41:00"),
  background: "light",
  transitionIn: { type: "wave" },
  transitionOut: "cut",
  data: {
    title: "ស្តង់ដារនីតិវិធីប្រតិបត្តិ (SOP)",
    items: [
      { text: "យន្តការទទួលព័ត៌មាន", at: at(S10, "00:03:34,301") },
      { text: "យន្តការទទួល និងដោះស្រាយពាក្យបណ្តឹង", at: at(S10, "00:03:36,072") },
    ],
    count: 7,
    countLabel: "គោលការណ៍សំខាន់ៗ",
    countAt: at(S10, "00:03:38,410"), // "ដែលក្នុងនោះមានគោលការណ៍សំខាន់ៗចំនួន ៧។"
  },
};

// ── S11 · Chapter 02 Call Center 1266 — 03:59.06 → 04:05.10 ────────────────────
const S11 = tc("03:42:15"); // client timing 2026-12-10
const S11_1266: Scene = {
  id: "S11-Chapter-1266",
  kind: "section",
  from: S11,
  to: tc("03:47:13"),
  background: "dark",
  transitionIn: CHAPTER_IN,
  transitionOut: "wipe",
  data: {
    index: "០២",
    kicker: { text: "ការងារប្រព័ន្ធទូរស័ព្ទសាធារណៈ" },
    headline: { text: "ក្រសួងពាណិជ្ជកម្ម <១២៦៦>", at: at(S11, "00:03:45,372") }, // client 2026-12-10: call-centre azure
  },
};

// ── S12 · 868 calls — 04:14.00 → 04:25.15 ──────────────────────────────────────
const S12 = tc("03:55:19");
const S12_CALLS: Scene = {
  id: "S12-Calls-868",
  kind: "gauge",
  from: S12,
  to: tc("04:08:09"), // client timing 2026-12-10
  background: "dark",
  transitionIn: { type: "globe", cx: 1390, cy: 650 },
  data: {
    title: "ការហៅចូលពីសាធារណជន",
    period: { text: "ក្នុងរយៈពេល ១១ខែ ឆ្នាំ២០២៦" }, // 00:04:09,760
    value: 868,
    unit: "លើក",
    valueAt: at(S12, "00:03:57,583"),
    share: {
      prefix: "ជាង",
      percent: 90,
      at: at(S12, "00:04:02,406"), // "សំណួរដែលមានការពាក់ព័ន្ធភាគច្រើនជាង ៩០ភាគរយ"
      label: "ពាក់ព័ន្ធនឹងការងារចុះបញ្ជីពាណិជ្ជកម្ម",
      labelAt: at(S12, "00:04:05,612"),
    },
  },
};

// ── S13 · Chapter 03 Training — 04:38.13 → 04:43.15 ────────────────────────────
const S13 = tc("04:22:18"); // client timing 2026-12-10
const S13_TRAINING: Scene = {
  id: "S13-Chapter-Training",
  kind: "section",
  from: S13,
  to: tc("04:25:16"),
  background: "dark",
  transitionIn: CHAPTER_IN,
  transitionOut: "wipe",
  data: {
    index: "០៣",
    kicker: { text: "ការងារបណ្តុះបណ្តាល" },
    headline: { text: "{ពង្រឹងសមត្ថភាពមន្ត្រី}", at: at(S13, "00:04:22,747") },
  },
};

// ── S14 · 48 trainings — 04:49.00 → 05:02.10 ───────────────────────────────────
const S14 = tc("04:32:07"); // client timing 2026-12-10
const S14_TRAINING: Scene = {
  id: "S14-Training-48",
  kind: "columns",
  from: S14,
  to: tc("04:44:06"),
  background: "light",
  transitionIn: { type: "wave" },
  data: {
    title: "វគ្គបណ្តុះបណ្តាល\nនិងសិក្ខាសាលា",
    period: { text: "ឆ្នាំ ២០២៦" }, // 00:04:43,800
    value: 48,
    unit: "លើក",
    valueAt: at(S14, "00:04:34,118"),
    breakdown: [
      { label: "វគ្គបណ្តុះបណ្តាល\nផ្ទៃក្នុង", value: 9, at: at(S14, "00:04:36,680") },
      { label: "វគ្គបណ្តុះបណ្តាល\nខាងក្រៅ", value: 21, at: at(S14, "00:04:39,280") },
      { label: "សិក្ខាសាលាក្នុង\nនិងក្រៅប្រទេស", value: 18, at: at(S14, "00:04:41,400") },
    ],
  },
};

// ── S15 · Chapter 04 Directions — 05:04:02 → 05:06:14, pushes straight into Direction 1 ──
const S15_DIRECTIONS: Scene = {
  id: "S15-Chapter-Directions",
  kind: "section",
  from: tc("04:45:21"), // client timing 2026-12-10
  to: tc("04:48:08"),
  background: "dark",
  transitionIn: CHAPTER_IN,
  transitionOut: "push", // client 2026-12-10: connected slide into Direction 1
  data: {
    index: "០៤",
    kicker: { text: "ទិសដៅការងារជាយុទ្ធសាស្ត្រ" }, // 00:05:02,600
    headline: { text: "{ទិសដៅអនុវត្តការងារបន្ត}" },
    pill: { text: "ឆ្នាំ ២០២៧" },
  },
};

// ── S16 · Directions 1–8 ──────────────────────────────────────────────────────────
// lines: approved v1 wording. detail (3rd line, client 2026-12-10): wording taken verbatim from the v3 SRT;
// `at` = when it is spoken (omitted where the SRT time falls outside a readable moment of the card).
type DirectionTiming = {
  from: string;
  to: string;
  /** card fully on screen at `from`: the slide-in starts MOTION.transitionIn frames earlier (covers a shot change) */
  fullAtFrom?: boolean;
  /** exit as a straight cut on `to` (on the footage's own shot change) instead of a dissolve */
  cutOut?: boolean;
  /** appear fully on `from` with no slide (cut-on-cut, when the footage changes shot at `from`) */
  cutIn?: boolean;
  /** connected push into the NEXT direction at `to` (no footage between the two cards) */
  pushOut?: boolean;
};
const DIRECTIONS: (DirectionTiming & { lines: [string, string]; detail: { text: string; at?: string } })[] = [
  {
    from: "04:48:08",
    to: "04:55:11", // client 2026-12-10
    lines: ["បន្តចុះធ្វើសវនកម្មលើ", "{ប្រព័ន្ធគ្រប់គ្រងផ្ទៃក្នុង}"],
    detail: { text: "នៃរដ្ឋបាលគណនេយ្យ-ហិរញ្ញវត្ថុ", at: "00:04:51,447" },
  },
  {
    // client 2026-12-10: cover the whole speaker shot 05:33.02 → 05:39.07 (B-roll before and after):
    // slide in over the B-roll, fully on screen at 05:33.01; cut out on the shot change at 05:39.08
    from: "05:14:20",
    to: "05:21:02",
    fullAtFrom: true,
    cutOut: true,
    lines: ["បន្តចុះពិនិត្យតាមដានការអនុវត្ត", "{លិខិតបទដ្ឋានគតិយុត្តពាក់ព័ន្ធ}"],
    detail: { text: "សេចក្តីណែនាំ អនុសាសន៍ផ្សេងៗ", at: "00:05:19,104" },
  },
  {
    // client 2026-12-10: speaker shot starts 05:44.17 → slide in over the B-roll, fully on screen at 05:44.16
    // (end 05:51.00 already dissolves over B-roll 05:50.12 → 05:52.00)
    from: "05:26:10",
    // holds until Direction 4 and pushes into it: the speaker shot 05:52.00 → 06:03 never shows between them
    // (this direction's topic is spoken until 05:55.9)
    to: "05:37:19",
    fullAtFrom: true,
    pushOut: true,
    lines: ["ត្រៀមចុះធ្វើការស៊ើបអង្កេត សិក្សាស្រាវជ្រាវ", "{ដោះស្រាយបណ្តឹង}"],
    detail: { text: "បណ្តឹងតវ៉ា បណ្តឹងបរិហារកេរ្តិ៍ បណ្តឹងអនាមិក", at: "00:05:29,073" },
  },
  {
    from: "05:37:19", // pushed in from Direction 3
    to: "05:45:24", // client 2026-12-10 rule: dissolve over the B-roll that starts 06:03.17, not over the speaker
    lines: ["បន្តរៀបចំឯកសារ", "{ស្តង់ដានីតិវិធីប្រតិបត្តិ (SOP)}"],
    detail: { text: "ដោយផ្តោតលើយន្តការវាយតម្លៃ លើអនុលោមភាព", at: "00:05:41,407" },
  },
  {
    // client 2026-12-10: speaker shot starts 06:08.11 after B-roll (06:04 → 06:08.10) → fully on screen at 06:08.10
    // (end 06:14.20 dissolves over the meeting B-roll 06:12.03 → 06:15.20)
    from: "05:50:04",
    to: "05:56:14",
    fullAtFrom: true,
    lines: ["ដឹកនាំពិនិត្យនិងដោះស្រាយ", "{បណ្តឹង/វិវាទពាណិជ្ជកម្មដែលកកស្ទះ}"],
    detail: { text: "ជាមួយនាយកដ្ឋានកម្មសិទ្ធិបញ្ញា" }, // spoken at 00:06:08,400 (card start)
  },
  {
    // same rule: speaker shot starts 06:15.20 after B-roll → fully on screen at 06:15.19
    from: "05:57:13",
    to: "06:04:14", // dissolve over the B-roll that starts 06:22.07, not over the speaker
    fullAtFrom: true,
    lines: ["បន្តសហការរៀបចំវគ្គបណ្តុះបណ្តាល", "{ពង្រឹងសមត្ថភាពមន្ត្រីរាជការ}"],
    detail: { text: "ជាមួយវិទ្យាស្ថានបណ្តុះបណ្តាលពាណិជ្ជកម្ម និងស្រាវជ្រាវ", at: "00:05:59,362" },
  },
  {
    from: "06:06:17", // speaker returns ≈06:25 → slide in over the B-roll (06:22.07 →), fully on screen at 06:24.23
    to: "06:13:04",
    fullAtFrom: true,
    lines: ["បន្តរៀបចំកិច្ចប្រជុំផ្សព្វផ្សាយ", "{ច្បាប់ និងលិខិតបទដ្ឋានគតិយុត្ត}"],
    detail: { text: "សំដៅពង្រឹងការយល់ដឹងបន្ថែម" }, // spoken at 00:06:30,462 (too close to the card end)
  },
  {
    from: "06:18:23",
    to: "06:25:19",
    lines: ["ពង្រឹងការគោរពវិន័យ", "{ក្រមសីលធម៌វិជ្ជាជីវៈសវនករ}"],
    detail: { text: "សាមគ្គីភាពផ្ទៃក្នុង ការផ្លាស់ប្តូរចែករំលែកផ្សេងៗ", at: "00:06:21,911" },
  },
];
const S16_DIRECTIONS: Scene[] = DIRECTIONS.map((d, i) => {
  // Direction 1 starts PUSH_FRAMES early so it slides in together with the chapter sliding out;
  // it is fully on screen exactly at 05:06:14, when the chapter card ends.
  const pushedIn = i === 0 || DIRECTIONS[i - 1].pushOut === true;
  const from = tc(d.from) - (pushedIn ? PUSH_FRAMES : d.fullAtFrom ? MOTION.transitionIn : 0);
  return {
    id: `S16-Direction-${i + 1}`,
    kind: "direction",
    from,
    to: tc(d.to),
    background: "light",
    transitionIn: pushedIn ? { type: "push" } : d.cutIn ? { type: "cut" } : { type: "slide" },
    transitionOut: d.cutOut ? "cut" : d.pushOut ? "push" : undefined,
    data: {
      step: i + 1,
      of: DIRECTIONS.length,
      lines: d.lines,
      detail: { text: d.detail.text, at: d.detail.at ? at(from, d.detail.at) : undefined },
    },
  };
});

export const SCENES: Scene[] = [
  S2_DECREE,
  S4_STRUCTURE,
  S5_RESULTS,
  S6_AUDIT,
  S7_RECOMMENDATIONS,
  S8_COMPLIANCE,
  S9_COMPLAINTS,
  S10_SOP,
  S11_1266,
  S12_CALLS,
  S13_TRAINING,
  S14_TRAINING,
  S15_DIRECTIONS,
  ...S16_DIRECTIONS,
];

/** Stops the render on overlapping scenes, scenes outside the video, or cues outside their card. */
export const validateScenes = (scenes: Scene[]) => {
  const ids = new Set<string>();
  scenes.forEach((s, i) => {
    if (ids.has(s.id)) throw new Error(`Duplicate scene id ${s.id}`);
    ids.add(s.id);
    if (s.to <= s.from) throw new Error(`${s.id}: ends before it starts`);
    if (s.from < 0 || s.to > DURATION_IN_FRAMES) throw new Error(`${s.id}: outside the video`);
    if (i > 0 && scenes[i - 1].to > s.from) {
      // the only allowed overlap: a connected push (prev pushes out while this pushes in)
      const pushPair = scenes[i - 1].transitionOut === "push" && s.transitionIn.type === "push";
      if (!pushPair || scenes[i - 1].to - s.from !== PUSH_FRAMES) throw new Error(`${scenes[i - 1].id} overlaps ${s.id}`);
    }
    const dur = s.to - s.from;
    const cues =
      JSON.stringify(s.data).match(/"(at|valueAt|countAt|childrenAt|summaryAt|nameAt|labelAt|total|done|remaining)":(-?\d+)/g) ?? [];
    for (const c of cues) {
      const v = Number(c.split(":")[1]);
      // "total/done/remaining" also appear as objects; only numeric matches reach here
      if (v < 0 || v >= dur) throw new Error(`${s.id}: cue ${c} is outside the card (0–${dur})`);
    }
  });
  return scenes;
};
validateScenes(SCENES);
