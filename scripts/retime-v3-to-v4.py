"""
One-off: convert every time literal in src/data/scenes.ts from the Version 3 timeline to Version 4.

Version 4 = Version 3 with parts removed (frame-exact, verified by audio alignment and the v3/v4 SRT diff):
  old frames removed           shift after it
  0:40.72-0:40.80 (7 f)        -7
  0:49.36-0:58.04 (219 f)      -226
  ~1:11.40 (3 f, "ដែល")        -229
  3:50.16-3:59.24 (227 f)      -456
  6:49.3-7:01.44 (245 f)       -701
SRT-style cues ("HH:MM:SS,mmm") are replaced by the matching v4 SRT line start; other times are shifted.
A time inside a removed range is clamped to the cut (start of the following kept material).
"""
import re, sys, difflib
sys.stdout.reconfigure(encoding="utf-8")
FPS = 25
D = sys.argv[1]  # folder with the SRT files

def load(p):
    s = open(p, encoding="utf-8-sig").read().replace("\r", "")
    out = []
    for b in s.strip().split("\n\n"):
        L = b.split("\n")
        if len(L) < 3: continue
        a, z = [t.strip() for t in L[1].split(" --> ")]
        out.append((a, z, " ".join(L[2:]).strip()))
    return out

v3 = load(D + "/GDIA_Script_2026_v3_corrected.srt"); v4 = load(D + "/GDIA_Script_2026_v4.srt")
norm = lambda t: re.sub(r"[\s។៕]", "", t)
srt_map = {}
sm = difflib.SequenceMatcher(a=[norm(x[2]) for x in v3], b=[norm(x[2]) for x in v4], autojunk=False)
for op, i1, i2, j1, j2 in sm.get_opcodes():
    if op in ("equal", "replace") and i2 - i1 == j2 - j1:
        for i, j in zip(range(i1, i2), range(j1, j2)):
            srt_map[v3[i][0]] = v4[j][0]

def frames(code):
    m = re.fullmatch(r"(\d+):(\d\d):(\d\d),(\d{3})", code)
    if m:
        h, mi, s, ms = map(int, m.groups()); return round((h * 3600 + mi * 60 + s + ms / 1000) * FPS)
    parts = [int(x) for x in re.split(r"[:.]", code)]
    h, mi, s, f = parts if len(parts) == 4 else [0] + parts
    return (h * 3600 + mi * 60 + s) * FPS + f

# (first old frame of a kept segment, shift) ; removed ranges are the gaps
SEG = [(0, 0), (1018, -7), (1451, -226), (1788, -229), (5981, -456), (11036, -701)]
REMOVED = [(1234, 1451), (5754, 5981)]  # [start, end) in old frames — the ones that can hold card times

def remap(f):
    for a, b in REMOVED:
        if a <= f < b:
            return a + [s for st, s in SEG if st <= a][-1], True  # clamp to the cut
    return f + [s for st, s in SEG if st <= f][-1], False

def fmt_mmssff(f):
    return f"{f // 1500:02d}:{(f // 25) % 60:02d}:{f % 25:02d}"

path = "src/data/scenes.ts"
src = open(path, encoding="utf-8").read()
rows = []
def sub(m):
    code = m.group(1)
    if code in srt_map:
        new = srt_map[code]; how = "SRT line"
    else:
        nf, clamped = remap(frames(code))
        new = (fmt_mmssff(nf) if not re.fullmatch(r"\d+:\d\d:\d\d,\d{3}", code)
               else f"{nf // 90000:02d}:{(nf // 1500) % 60:02d}:{(nf // 25) % 60:02d},{(nf % 25) * 40:03d}")
        how = "clamped to cut" if clamped else "shifted"
    rows.append((code, new, how))
    return f'"{new}"'
out = re.sub(r'"(\d{1,2}:\d\d[.:]\d\d|\d\d:\d\d:\d\d[:,]\d{2,3})"', sub, src)
for code, new, how in rows:
    print(f"{code:>14} -> {new:<14} {how}")
if "--write" in sys.argv:
    open(path, "w", encoding="utf-8").write(out); print("written", len(rows), "times")
