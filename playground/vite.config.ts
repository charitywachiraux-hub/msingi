import { defineConfig } from "vitest/config";
import vue from "@vitejs/plugin-vue";
import react from "@vitejs/plugin-react";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";

// The components live in ../src/msingi, outside this folder, so make sure
// they use this folder's copies of each framework.
export default defineConfig({
  plugins: [vue(), svelte(), react(), tailwindcss()],
  resolve: { dedupe: ["vue", "svelte", "react", "react-dom"] },
  server: { port: 3102, fs: { allow: [".."] } },
  test: { environment: "node", include: ["tests/**/*.test.ts"] },
});
