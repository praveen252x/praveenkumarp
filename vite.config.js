import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Standard Vite config for local development and normal production builds
// (npm run dev / npm run build -> outputs to dist/ with hashed asset files).
export default defineConfig({
  base: "/praveenkumarp/",
  plugins: [react()],
});
