import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import { resolve } from "path";

export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  build: {
    rollupOptions: {
      input: resolve(__dirname, "src/entry.client.tsx"),
    },
    ssr: resolve(__dirname, "src/entry.server.tsx"),
    outDir: ".vercel/output",
  },
});
