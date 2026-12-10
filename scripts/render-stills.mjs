// Render PNG stills from one shared bundle.
// Usage: node scripts/render-stills.mjs <compositionId>[@frame@frame...] ...
// Without @frames: one still near the end of the scene card (final state).
// The bundle and the per-still asset folders copy public/ (≈4 GB video) into %TEMP%; all are deleted when the script ends.
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const root = process.cwd();
// Remotion leaves a full copy of the video in %TEMP%/remotion-v4.*-assets* per still; remove the ones this run creates.
const assetDirs = () => new Set(fs.readdirSync(os.tmpdir()).filter((n) => /^remotion-v[\d.]+-assets/.test(n)));
const before = assetDirs();
const serveUrl = await bundle({ entryPoint: path.join(root, "src/index.ts"), publicDir: path.join(root, "public") });
try {
  for (const spec of process.argv.slice(2)) {
    const [id, ...frames] = spec.split("@");
    const comp = await selectComposition({ serveUrl, id, timeoutInMilliseconds: 180000 });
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
  // Remotion's video decoder keeps its asset folder open until THIS process exits, so the cleanup
  // runs in a detached helper that waits for our exit and then deletes the folders (with retries).
  const dirs = [serveUrl, ...[...assetDirs()].filter((n) => !before.has(n)).map((n) => path.join(os.tmpdir(), n))];
  const helper = `
    const fs = require("fs");
    const dirs = ${JSON.stringify(dirs)};
    const parent = ${process.pid};
    const alive = () => { try { process.kill(parent, 0); return true; } catch { return false; } };
    const tick = (n) => {
      if (alive() && n < 120) return setTimeout(() => tick(n + 1), 500);
      for (const d of dirs) { try { fs.rmSync(d, { recursive: true, force: true, maxRetries: 20, retryDelay: 500 }); } catch {} }
    };
    tick(0);`;
  spawn(process.execPath, ["-e", helper], { detached: true, stdio: "ignore", windowsHide: true }).unref();
}
