import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base를 상대 경로로 두어, 앱인토스가 번들을 어떤 경로에서 서빙하더라도
// index.html이 자기 위치 기준으로 assets를 찾도록 합니다.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
