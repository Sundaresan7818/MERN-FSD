import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Replace this with your Exercise 3 Bank Requests Render URL.
// Do not add a slash at the end.
const BACKEND = "http://localhost:5000";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: BACKEND,
        changeOrigin: true
      }
    }
  }
});