import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import checker from "vite-plugin-checker";
import commonJs from "vite-plugin-commonjs";
import svgr from "vite-plugin-svgr";
import tsconfigPaths from "vite-tsconfig-paths";
import path from "path";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [
      react(),
      tsconfigPaths(),
      commonJs(),
      svgr({ include: "**/*.svg" }),
      checker({
        typescript: true,
      }),
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
        timers: "timers-browserify",
        stream: "stream-browserify",
      },
    },
    base: "/",
    server: {
      open: "/",
      port: 5173,
    },
    test: {
      environment: "jsdom",
    },
    build: {
      outDir: "build",
      commonjsOptions: { transformMixedEsModules: true },
      sourcemap: env.VITE_ENABLE_SOURCE_MAP === "true",
      rollupOptions: {
        output: {
          assetFileNames: (assetInfo) => {
            if (
              Array.isArray(assetInfo.names) &&
              assetInfo.names.some((name) =>
                /\.(eot|ttf|woff|woff2)$/.test(name)
              )
            ) {
              return "static/media/[name][extname]";
            } else if (
              Array.isArray(assetInfo.names) &&
              assetInfo.names.some((name) => /\.css$/.test(name))
            ) {
              return "static/css/[name]-[hash][extname]";
            }
            return "static/media/[name]-[hash][extname]";
          },
          chunkFileNames: "static/js/[name]-[hash].js",
          entryFileNames: "[name]-[hash].js",
        },
      },
    },
  };
});
