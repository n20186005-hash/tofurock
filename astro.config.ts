import { copyFile } from "node:fs/promises";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// 預設正式網域為 HTTPS 絕對網址，確保 canonical、Open Graph 與 sitemap 始終為絕對 HTTPS。
// 仍可用 PUBLIC_SITE_URL 環境變數覆寫（例如部署到預覽環境）。
const configuredSite = (process.env.PUBLIC_SITE_URL?.trim()) || "https://tofurock.com";
const site =
  /^https?:\/\//.test(configuredSite) ? configuredSite.replace(/\/$/, "") : "https://tofurock.com";

export default defineConfig({
  site,
  trailingSlash: "always",
  integrations: [
    sitemap(),
    {
      name: "direct-sitemap",
      hooks: {
        "astro:build:done": async ({ dir }) => {
          // The generated site fits in a single child sitemap.
          await copyFile(new URL("sitemap-0.xml", dir), new URL("sitemap.xml", dir));
        },
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
