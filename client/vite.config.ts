import react from "@vitejs/plugin-react";
import tailwind from "tailwindcss";
import { defineConfig } from "vite";
import { imagetools } from "vite-imagetools";
import viteImagemin from "vite-plugin-imagemin";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    imagetools(),
    viteImagemin({
      gifsicle: {
        optimizationLevel: 7,
        interlaced: false,
      },
      optipng: {
        optimizationLevel: 7,
      },
      mozjpeg: {
        quality: 60, // More aggressive compression
      },
      pngquant: {
        quality: [0.5, 0.7], // More aggressive compression
        speed: 4,
      },
      svgo: {
        plugins: [
          {
            name: "removeViewBox",
          },
          {
            name: "removeEmptyAttrs",
            active: false,
          },
          {
            name: "removeComments",
          },
          {
            name: "removeMetadata",
          },
        ],
      },
      webp: {
        quality: 70,
        method: 6,
      },
    }),
  ],
  base: "/",
  server: {
    port: 5173,
    strictPort: false,
    host: true,
  },
  css: {
    postcss: {
      plugins: [tailwind()],
    },
  },
});
