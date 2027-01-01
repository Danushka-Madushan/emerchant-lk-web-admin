import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => ({
  base: mode === "production" ? "/emerchant-lk-web-admin/" : "/",
  plugins: [react(), tailwindcss()],
}));
