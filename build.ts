#!/usr/bin/env bun
import Bun from "bun";

const build = await Bun.build({
  entrypoints: ["./index.html"],
  outdir: "./build",
  splitting: true,
  minify: true,
  sourcemap: "external"
});

if (!build.success) {
  console.error(build.logs);
  process.exit(1);
}
