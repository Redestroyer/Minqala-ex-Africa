#!/usr/bin/env bun
import Bun from "bun";

import { svgr } from "bun-plugin-svgr";

const build = await Bun.build({
  entrypoints: ["./index.html"],
  outdir: "./build",
  splitting: false,
  minify: true,
  sourcemap: "none",
  compile: true,
  target: "browser",
  plugins: [svgr()]
});

if (!build.success) {
  console.error(build.logs);
  process.exit(1);
}
