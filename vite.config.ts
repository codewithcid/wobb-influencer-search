import path from "path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  // Served from "/" locally and on Vercel/Netlify; the GitHub Pages workflow
  // sets VITE_BASE to "/<repo>/" so project-page URLs resolve correctly.
  base: process.env.VITE_BASE || "/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // Vendor libs rarely change — split them out for better browser caching.
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (id.includes("framer-motion")) return "motion";
          if (/[\\/]react(-dom|-router[^/]*)?[\\/]/.test(id)) return "react";
        },
      },
    },
  },
});
