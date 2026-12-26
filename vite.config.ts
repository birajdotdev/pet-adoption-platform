import { defineConfig, lazyPlugins } from "vite-plus";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import convexPlugin from "@convex-dev/eslint-plugin";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  lint: {
    plugins: ["oxc", "typescript", "react"],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    ignorePatterns: [
      "dist/**",
      "src/convex/_generated/**",
      "src/components/ui/**",
      "vite.config.ts",
    ],
    jsPlugins: ["@convex-dev/eslint-plugin"],
    overrides: [
      {
        files: ["src/convex/**/*.ts"],
        rules: convexPlugin.configs.recommended[0].rules,
      },
    ],
    rules: {
      "react/rules-of-hooks": "error",
      "react/exhaustive-deps": "warn",
      "react/only-export-components": [
        "warn",
        {
          allowConstantExport: true,
        },
      ],
      "typescript/no-useless-default-assignment": "off",
    },
  },
  fmt: {
    printWidth: 80,
    sortPackageJson: false,
    ignorePatterns: [
      ".agents/skills/",
      ".claude/skills/",
      "convex/_generated/",
      "src/convex/_generated/",
      "example/convex/_generated/",
    ],
  },
  plugins: lazyPlugins(() => [tailwindcss(), react()]),
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
