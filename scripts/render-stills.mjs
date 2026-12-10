// Render PNG stills from one shared bundle.
// Usage: node scripts/render-stills.mjs <compositionId>[@frame@frame...] ...
// Without @frames: one still near the end of the scene card (final state).
// The bundle and the per-still asset folders copy the ≈4 GB video into %TEMP%; all are deleted when the script ends.
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const root = process.cwd();
// Remotion leaves a full copy of the video in %TEMP%/remotion-v4.*-assets* per still; remove the ones this run creates.
const assetDirs = () => new Set(fs.readdirSync(os.tmpdir()).filter((n) => /^remotion-v[\d.]+-assets/.test(n)));
const before = assetDirs();
const serveUrl = await bundle({ entryPoint: path.join(root, "src/index.ts"), publicDir: path.join(root, "render-public") });
try {
  for (const spec of process.argv.slice(2)) {
    const [id, ...frames] = spec.split("@");
    const comp = await selectComposition({ serveUrl, id });
    const list = frames.length ? frames.map(Number) : [comp.durationInFrames - 75 - 22];
    for (const frame of list) {
      await renderStill({
        serveUrl,
        composition: comp,
        frame,
        output: path.join(root, `renders/scenes/${id}_f${frame}.png`),
        imageFormat: "png",
        timeoutInMilliseconds: 180000,
      });
      console.log("ok", id, frame);
    }
  }
} finally {
  fs.rmSync(serveUrl, { recursive: true, force: true });
  for (const n of assetDirs()) if (!before.has(n)) fs.rmSync(path.join(os.tmpdir(), n), { recursive: true, force: true });
}
