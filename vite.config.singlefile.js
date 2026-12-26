import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// Optional: bundles the whole app into one self-contained HTML file.
// Not required for normal development — only used to generate a quick
// shareable preview (npm run build -- --config vite.config.singlefile.js).
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  build: {
    outDir: "dist-singlefile",
  },
});
