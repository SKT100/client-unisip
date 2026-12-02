
import { defineConfig } from "vite";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    tailwindcss(),
    reactRouter(),
  ],
  build: {
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (
              id.includes("react") ||
              id.includes("react-dom") ||
              id.includes("react-router")
            ) {
              return "vendor-react";
            }

            if (
              id.includes("framer-motion") ||
              id.includes("gsap") ||
              id.includes("lenis")
            ) {
              return "vendor-animation";
            }

            if (
              id.includes("lucide-react") ||
              id.includes("@tabler/icons-react")
            ) {
              return "vendor-icons";
            }

            return "vendor-libs";
          }
        },
      },
    },
  },
});
