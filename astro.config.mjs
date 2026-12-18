// VEON demo base: technical setup only. Visual design comes from design/concept.md of each client.
import { defineConfig } from "astro/config";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// The single-page demo must open from any place: domain root, a sub-path (GitHub Pages) or file:// (review screenshots).
// After the build, root-absolute asset paths become relative: index.html → ./_astro, ./img, ./fonts; CSS in _astro → ../fonts.
const relativeAssets = () => ({
  name: "veon-relative-assets",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      const root = fileURLToPath(dir);
      const assets = /(["'(])\/(_astro|img|fonts)\//g;
      for (const name of await readdir(root)) {
        if (!name.endsWith(".html")) continue;
        const p = join(root, name);
        await writeFile(p, (await readFile(p, "utf8")).replace(assets, "$1./$2/"));
      }
      const astroDir = join(root, "_astro");
      for (const name of await readdir(astroDir).catch(() => [])) {
        if (!/\.(css|js)$/.test(name)) continue;
        const p = join(astroDir, name);
        const src = await readFile(p, "utf8");
        const out = name.endsWith(".css") ? src.replace(assets, "$1../$2/") : src;
        if (out !== src) await writeFile(p, out);
      }
    },
  },
});

export default defineConfig({
  build: { inlineStylesheets: "auto" },
  compressHTML: true,
  devToolbar: { enabled: false },
  integrations: [relativeAssets()],
});
