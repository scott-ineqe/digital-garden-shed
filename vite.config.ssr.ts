import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: resolve(__dirname, "src/entry.client.tsx"),
    },
    ssr: resolve(__dirname, "src/entry.server.tsx"),
    outDir: ".vercel/output",
  },
});
