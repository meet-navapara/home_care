import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "tailwindcss";
import path from "path";

export default defineConfig({
  plugins: [react()],
  esbuild: {
    drop: ["console", "debugger"], // Disable console.log
  },
  define: {
    global: "window",
  },
  server: {
    host: "0.0.0.0", // Allow all connections in Docker
    port: 3000, // Optional: specify port
  },
  css: {
    postcss: {
      plugins: [tailwindcss()],
    },
  },
  resolve: {
    alias: {
      "@emotion/react": path.resolve("node_modules/@emotion/react"),
      "@emotion/styled": path.resolve("node_modules/@emotion/styled"),
    },
  },
  assetsInclude: ["**/*.HEIC"],
  optimizeDeps: {
    include: [
      "react-form-builder2",
      "hoist-non-react-statics",
      "react-redux",
      "recharts",
      "@emotion/react",
      "@emotion/styled",
      "dayjs",
      "aos",
    ], // Added @emotion/styled
    ssr: {
      noExternal: ["react-form-builder2"], // Force Vite to bundle this CJS package
    },
  },
});
