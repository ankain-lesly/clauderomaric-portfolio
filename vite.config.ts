import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import netlify from '@netlify/vite-plugin-tanstack-start'
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(() => {
  return {
    server: {
      port: 3000,
    },
    resolve: {
      tsconfigPaths: true,
    },
    plugins: [
      tailwindcss(),
      tanstackStart(),
      //   {
      //   target: "react",
      //   srcDirectory: "src",
      //   autoCodeSplitting: true,
      // }
      react(),
      netlify()
    ],
  };
});
