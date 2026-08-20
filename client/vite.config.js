import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // 本地 /enapi/* → https://www.wangsanshui.com/enapi/*
      '/enapi': 'https://www.wangsanshui.com',
    },
  },
});
