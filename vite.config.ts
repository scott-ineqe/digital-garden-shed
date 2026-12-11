// vite.config.ts
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  nitro: {
    preset: "vercel",
  },
  tanstackStart: {
    server: {
      entry: "./entry.server.tsx", // Resolves relative to src/ (use "./src/entry.server.tsx" if root-relative in your version)
    },
  },
});