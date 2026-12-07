import { defineConfig } from "vite";
import react from "@vitejs/plugin-react"; // keep your existing framework plugin
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
