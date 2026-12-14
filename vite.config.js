import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// 해시 라우팅 + 상대 경로라서 레포 이름과 상관없이 GitHub Pages에서 동작한다
export default defineConfig({
  base: "./",
  plugins: [react()],
});
