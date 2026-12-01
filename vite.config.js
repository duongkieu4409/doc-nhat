import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Tên file có mã băm: mỗi lần cập nhật là tên mới, điện thoại không giữ bản cũ
export default defineConfig({
  base: './',
  plugins: [react()],
});
