import { defineConfig } from "vite";
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { routes } from "./src/routes.js";

export default defineConfig(({ command }) => ({
  base: command === "build" ? "/Inle-Cotton-/" : "/",
  plugins: [{
    name: "static-page-entries",
    apply: "build",
    writeBundle({ dir }) {
      for (const route of routes) {
        const folder = join(dir, route);
        mkdirSync(folder, { recursive: true });
        copyFileSync(join(dir, "index.html"), join(folder, "index.html"));
      }
    },
  }],
}));
