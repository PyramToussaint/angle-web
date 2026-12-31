import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({ base: process.env.BASE_PATH || "/", root: "client", plugins: [react()], build: { outDir: "../dist", emptyOutDir: true } });
