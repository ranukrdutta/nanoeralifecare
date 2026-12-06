
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.svg", "icons/*.png"],
      manifest: {
        name: "NanoEra Lifecare",
        short_name: "Lifecare",
        description: "Healthcare that finds you, wherever you are.",
        theme_color: "#0A2A43",
        background_color: "#F5F9FA",
        display: "standalone",
        start_url: "/",
        icons: [
          { src: "icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icons/icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        // Never cache API/auth traffic. Only the static app shell is cached.
        navigateFallbackDenylist: [/^\/api\//, /supabase/],
        runtimeCaching: [],
      },
    }),
  ],
  build: {
    rollupOptions: {
      output: { manualChunks: { supabase: ["@supabase/supabase-js"], vendor: ["react", "react-dom", "react-router-dom", "zod"] } },
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    css: false,
  },
});
