import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Tên file cố định để trang trên claude.ai cập nhật đúng chỗ mỗi lần đăng lại
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { rollupOptions: { output: { entryFileNames: 'assets/app.js', chunkFileNames: 'assets/[name].js', assetFileNames: 'assets/[name][extname]' } } },
});
