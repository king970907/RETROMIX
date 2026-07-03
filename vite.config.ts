/// <reference types="vitest/config" />
import { fileURLToPath } from "url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    server: {
      deps: {
        // pixelium 的 es 模組直接 import CSS,需交給 Vite 轉換
        inline: ["@pixelium/web-vue"],
      },
    },
  },
});
