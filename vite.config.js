import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  base: "/Amir_industrial_padideh/",

  devtools: {
    apply: "serve",
  },

  plugins: [react()],
});
