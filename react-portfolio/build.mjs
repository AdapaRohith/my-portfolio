// npm run dev    starts a local server and rebuilds when you save a file
// npm run build  writes the finished site to dist/
import { context, build } from "esbuild";
import { cpSync, rmSync } from "node:fs";

const dev = process.argv.includes("--dev");

const options = {
  entryPoints: { app: "src/main.jsx" },
  outdir: "dist/assets",
  bundle: true,
  format: "iife",
  jsx: "automatic",
  target: ["es2020"],
  loader: { ".woff": "file" },
  minify: !dev,
  sourcemap: dev,
  define: { "process.env.NODE_ENV": dev ? '"development"' : '"production"' },
  logLevel: "info",
};

rmSync("dist", { recursive: true, force: true });
cpSync("public", "dist", { recursive: true });

if (dev) {
  const ctx = await context(options);
  await ctx.watch();
  const { port } = await ctx.serve({ servedir: "dist", port: 5173 });
  console.log(`Open http://localhost:${port}`);
} else {
  await build(options);
}
