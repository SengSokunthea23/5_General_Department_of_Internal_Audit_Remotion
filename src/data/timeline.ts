/**
 * GDIA — Annual Report 2026 & Directions 2027 (Internal Audit)
 * SINGLE SOURCE OF TRUTH for every on-screen text and timing.
 *
 * Style: full-screen typographic cards, as in the reference video
 * (public/Learn_Style_And_Motion). Between cards the original footage plays untouched.
 *
 * Copy: "GDIA's Video Script-2026.pdf" + spoken wording from the SRT.
 * Timing: the user's SRT — write times exactly as in the SRT with t("m:ss.ff") (ff = frame @25fps).
 *
 * TEXT MARKUP inside a line:
 *   {text}  → blue emphasis (bold)
 *   [text]  → red emphasis (bold) — use sparingly
 *
 * LINE OPTIONS:
 *   size: "sm" | "md" | "lg" | "xl"   (xl = hero number)
 *   at:   time the line appears (default: staggered after the card starts)
 *   blur: true → number reveal (blur → sharp)
 *   pill: true → rounded tag
 */

/** "m:ss.ff" (ff = frame at 25 fps, as in the SRT) → seconds */
export const t = (code: string) => {
  const [m, s, f = "0"] = code.split(/[:.]/);
  return Number(m) * 60 + Number(s) + Number(f) / 25;
};

export type Timed = { from: number; to: number };

export type Background = "paper" | "sky" | "network";

export type Line = {
  text: string;
  size?: "sm" | "md" | "lg" | "xl";
  at?: number;
  blur?: boolean;
  pill?: boolean;
};

export type FullCard = Timed & { name: string; bg: Background; lines: Line[] };

export const SPEAKER = {
  name: "ឯកឧត្តម ឡាយ សុខសៅគន្ធា", // spelling confirmed by the client 2026-12-09
  role: "អគ្គនាយកនៃអគ្គនាយកដ្ឋានសវនកម្មផ្ទៃក្នុង",
};

// The source already has its own speaker lower third at ~0:12–0:20.
// Our own lower third is turned off at the client's request (was 6:56.00–7:04.00).
// To bring it back, add an entry such as { from: t("6:56.00"), to: t("7:04.00") }.
export const LOWER_THIRDS: Timed[] = [];

const kh2 = (n: number) => String(n).padStart(2, "0").replace(/\d/g, (d) => "០១២៣៤៥៦៧៨៩"[Number(d)]);

const DIRECTIONS: (Timed & { lines: string[] })[] = [
  { from: t("5:06.14"), to: t("5:13.00"), lines: ["បន្តចុះធ្វើសវនកម្មលើ", "{ប្រព័ន្ធគ្រប់គ្រងផ្ទៃក្នុង}"] },
  { from: t("5:33.01"), to: t("5:39.05"), lines: ["បន្តចុះពិនិត្យតាមដានការអនុវត្ត", "{លិខិតបទដ្ឋានគតិយុត្តពាក់ព័ន្ធ}"] },
  { from: t("5:44.13"), to: t("5:51.00"), lines: ["ត្រៀមចុះធ្វើការស៊ើបអង្កេត សិក្សាស្រាវជ្រាវ", "{ដោះស្រាយបណ្តឹង}"] },
  { from: t("5:56.00"), to: t("6:02.10"), lines: ["បន្តរៀបចំឯកសារ", "{ស្តង់ដានីតិវិធីប្រតិបត្តិ (SOP)}"] },
  { from: t("6:08.10"), to: t("6:14.20"), lines: ["ដឹកនាំពិនិត្យនិងដោះស្រាយ", "{បណ្តឹង/វិវាទពាណិជ្ជកម្មដែលកកស្ទះ}"] },
  { from: t("6:15.19"), to: t("6:22.00"), lines: ["បន្តសហការរៀបចំវគ្គបណ្តុះបណ្តាល", "{ពង្រឹងសមត្ថភាពមន្ត្រីរាជការ}"] },
  { from: t("6:24.23"), to: t("6:31.10"), lines: ["បន្តរៀបចំកិច្ចប្រជុំផ្សព្វផ្សាយ", "{ច្បាប់ និងលិខិតបទដ្ឋានគតិយុត្ត}"] },
  { from: t("6:37.04"), to: t("6:44.00"), lines: ["ពង្រឹងការគោរពវិន័យ", "{ក្រមសីលធម៌វិជ្ជាជីវៈសវនករ}"] },
];

export const CARDS: FullCard[] = [
  // ── 01 · Results ────────────────────────────────────────────────────
  {
    name: "01 Title — Results",
    bg: "sky",
    from: t("1:49.12"), // "ខ្ញុំសូមអនុញ្ញាតចូលដល់លទ្ធផលការងារ..."
    to: t("1:55.10"),
    lines: [
      { text: "សកម្មភាព និងលទ្ធផល", size: "md" },
      { text: "{ការងារដែលសម្រេចបាន}", size: "lg" },
      { text: "ឆ្នាំ ២០២៦", pill: true },
    ],
  },
  {
    name: "ក. 13 audit sites",
    bg: "paper",
    from: t("2:21.10"), // 2:22.22 "សរុប ចំនួន ១៣សវនដ្ឋាន"
    to: t("2:27.15"),
    lines: [
      { text: "ការចុះសវនកម្មលើប្រព័ន្ធគ្រប់គ្រងផ្ទៃក្នុង", size: "md" },
      { text: "{១៣} សវនដ្ឋាន", size: "xl", blur: true, at: t("2:22.22") },
      { text: "ប្រតិបត្តិការឆ្នាំ២០២៥ និងបណ្តាឆ្នាំពាក់ព័ន្ធ", size: "sm" },
    ],
  },
  {
    name: "ខ. 89% recommendations",
    bg: "network",
    from: t("2:36.10"), // 2:35.08 "...៤៥អនុសាសន៍ ... ៤០ ... ៨៩% ... ៥"
    to: t("2:48.15"),
    lines: [
      { text: "ការកែលម្អតាមអនុសាសន៍សវនកម្មគ្រាមុន", size: "md" },
      { text: "ការិយបរិច្ឆេទ ២០២៤ និងបណ្តាឆ្នាំពាក់ព័ន្ធ", pill: true },
      { text: "អនុវត្តពេញលេញ {៤០} អនុសាសន៍ ស្មើនឹង {៨៩%}", size: "lg", blur: true, at: t("2:39.00") },
      { text: "ក្នុងចំណោម ៤៥ អនុសាសន៍ · បន្តកែលម្អបន្ថែម ៥ អនុសាសន៍", size: "sm", at: t("2:43.00") },
    ],
  },
  {
    name: "គ. 75% legal compliance",
    bg: "paper",
    from: t("3:08.00"), // 2:49.03 "...១៣អង្គភាព ... ២៤ ... ១៨ ... ៧៥% ... ៦"
    to: t("3:21.15"),
    lines: [
      { text: "ការតាមដានការអនុវត្តច្បាប់ និងលិខិតបទដ្ឋានគតិយុត្ត", size: "md" },
      { text: "លើ {១៣} អង្គភាព", size: "md" },
      { text: "អនុវត្តពេញលេញ {១៨} អនុសាសន៍ ស្មើនឹង {៧៥%}", size: "lg", blur: true, at: t("3:12.00") },
      { text: "ក្នុងចំណោម ២៤ អនុសាសន៍ · បន្តកែលម្អបន្ថែម ៦ អនុសាសន៍", size: "sm", at: t("3:16.00") },
    ],
  },
  {
    name: "ឃ. 2 complaints",
    bg: "sky",
    from: t("3:24.15"), // 3:25.02 "...២ករណី ... ១ករណី ... ១ករណីទៀត"
    to: t("3:34.15"),
    lines: [
      { text: "ការទទួល និងដោះស្រាយពាក្យបណ្តឹង", size: "md" },
      { text: "{២} ករណី", size: "xl", blur: true, at: t("3:26.15") },
      { text: "ដោះស្រាយបញ្ចប់ជាស្ថាពរ ១ ករណី · កំពុងដោះស្រាយ ១ ករណី", size: "sm", at: t("3:29.00") },
    ],
  },
  {
    name: "SOP — 7 principles",
    bg: "paper",
    from: t("3:43.15"), // 3:34.24 SOP "...គោលការណ៍សំខាន់ៗចំនួន ៧"
    to: t("3:50.00"),
    lines: [
      { text: "ស្តង់ដានីតិវិធីប្រតិបត្តិ (SOP)", size: "md" },
      { text: "យន្តការទទួល និងដោះស្រាយពាក្យបណ្តឹង", size: "sm" },
      { text: "គោលការណ៍សំខាន់ៗ {៧}", size: "lg", blur: true, at: t("3:46.00") },
    ],
  },

  // ── 02 · Call Center 1266 ───────────────────────────────────────────
  {
    name: "02 Title — Call Center 1266",
    bg: "sky",
    from: t("3:59.06"),
    to: t("4:05.10"),
    lines: [
      { text: "ការងារប្រព័ន្ធទូរសព្ទសាធារណៈ", size: "md" },
      { text: "{ក្រសួងពាណិជ្ជកម្ម} [១២៦៦]", size: "lg" },
    ],
  },
  {
    name: "868 calls",
    bg: "network",
    from: t("4:14.00"), // 4:09.19 "...១១ខែ ... ៨៦៨លើក" · 4:19.04 "...ជាង ៩០ភាគរយ..."
    to: t("4:25.15"),
    lines: [
      { text: "ការហៅចូលពីសាធារណជន", size: "md" },
      { text: "{៨៦៨} លើក", size: "xl", blur: true, at: t("4:15.10") },
      { text: "ក្នុងរយៈពេល ១១ខែ ឆ្នាំ២០២៦", pill: true },
      { text: "ជាង {៩០%} ពាក់ព័ន្ធនឹងការងារចុះបញ្ជីពាណិជ្ជកម្ម", size: "md", at: t("4:20.10") },
    ],
  },

  // ── 03 · Training ───────────────────────────────────────────────────
  {
    name: "03 Title — Training",
    bg: "sky",
    from: t("4:38.13"),
    to: t("4:43.15"),
    lines: [
      { text: "ការងារបណ្តុះបណ្តាល", size: "md" },
      { text: "{ពង្រឹងសមត្ថភាពមន្ត្រី}", size: "lg" },
    ],
  },
  {
    name: "48 trainings",
    bg: "paper",
    from: t("4:49.00"), // "...៤៨ លើក" · 4:54.23 ៩ · 4:57.13 ២១ · 4:59.16 ១៨
    to: t("5:02.10"),
    lines: [
      { text: "វគ្គបណ្តុះបណ្តាល និងសិក្ខាសាលា", size: "md" },
      { text: "{៤៨} លើក", size: "xl", blur: true, at: t("4:50.15") },
      { text: "វគ្គបណ្តុះបណ្តាលផ្ទៃក្នុង {៩} លើក", size: "sm", at: t("4:54.23") },
      { text: "វគ្គបណ្តុះបណ្តាលខាងក្រៅ {២១} លើក", size: "sm", at: t("4:57.13") },
      { text: "សិក្ខាសាលាក្នុង និងក្រៅប្រទេស {១៨} លើក", size: "sm", at: t("4:59.16") },
    ],
  },

  // ── 04 · Directions ─────────────────────────────────────────────────
  {
    name: "04 Title — Directions",
    bg: "network",
    from: t("5:02.15"),
    to: t("5:06.14"),
    lines: [
      { text: "{ទិសដៅអនុវត្តការងារបន្ត}", size: "lg" },
      { text: "ឆ្នាំ ២០២៧", pill: true },
    ],
  },
  ...DIRECTIONS.map(
    (d, i): FullCard => ({
      name: `Direction ${i + 1}`,
      bg: "sky",
      from: d.from,
      to: d.to,
      lines: [
        { text: `ទិសដៅទី ${kh2(i + 1)}`, pill: true },
        { text: d.lines[0], size: "md" },
        { text: d.lines[1], size: "lg" },
      ],
    }),
  ),
];
