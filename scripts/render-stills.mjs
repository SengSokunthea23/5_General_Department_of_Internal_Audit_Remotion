import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
const root = process.cwd();
const serveUrl = await bundle({ entryPoint: path.join(root, "src/index.ts"), publicDir: path.join(root, "render-public") });
const ids = process.argv.slice(2);
for (const spec of ids) {
  const [id, ...frames] = spec.split("@");
  const comp = await selectComposition({ serveUrl, id });
  const fs = frames.length ? frames.map(Number) : [comp.durationInFrames - 75 - 22];
  for (const frame of fs) {
    await renderStill({ serveUrl, composition: comp, frame, output: path.join(root, `renders/scenes/${id}_f${frame}.png`), imageFormat: "png", timeoutInMilliseconds: 180000 });
    console.log("ok", id, frame);
  }
}
