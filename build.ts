#!/usr/bin/env bun
import Bun from "bun";

const build = await Bun.build({
  entrypoints: ["./index.html"],
  outdir: "./build",
  splitting: false,
  minify: true,
  sourcemap: "none",
  compile: true,
  target: "browser",
  plugins: []
});

if (!build.success) {
  console.error(build.logs);
  process.exit(1);
}
