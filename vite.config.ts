import path from "node:path";
import { readFileSync } from "node:fs";
import { defineConfig, type Plugin } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";

// Emits the extension manifest into the build output so `dist/` is a
// ready-to-load unpacked extension.
function emitManifest(): Plugin {
  return {
    name: "emit-manifest",
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "manifest.json",
        source: readFileSync(
          path.resolve(import.meta.dirname, "manifest.json"),
          "utf-8",
        ),
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
    emitManifest(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  build: {
    // Build the content script as a single self-contained IIFE bundle that
    // Chrome can inject directly (no code-splitting, no HTML entry).
    rollupOptions: {
      input: path.resolve(import.meta.dirname, "src/content/main.tsx"),
      output: {
        format: "iife",
        entryFileNames: "content.js",
        inlineDynamicImports: true,
      },
    },
  },
});
