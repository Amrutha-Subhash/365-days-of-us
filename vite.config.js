import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// BASE_PATH is set when publishing to GitHub Pages (the site lives at /<repo>/).
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || "/",
});
