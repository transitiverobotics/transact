import path from "path"
import os from "os"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
      "@config": path.resolve(import.meta.dirname, "./src/client/config"),
      "@components": path.resolve(import.meta.dirname, "./src/client/components"),
      "@sections": path.resolve(import.meta.dirname, "./src/client/sections"),
      "@models": path.resolve(import.meta.dirname, "./src/client/models")
    },
  },
  server: {
    allowedHosts: [
      `${os.hostname()}.local`
    ]
  }
})