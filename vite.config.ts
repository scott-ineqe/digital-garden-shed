// vite.config.ts
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    tsconfigPaths(),
    tailwindcss(),
    tanstackStart({
      srcDirectory: "src",
      client: {
        entry: "./entry.client.tsx",
      },
      server: {
        entry: "./entry.server.tsx",
      },
    }),
    nitro({
      preset: "vercel",
    }),
    viteReact(),
  ],
});