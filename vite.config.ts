import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// 빌드 결과를 dist/index.html 한 파일로 묶어, 더블클릭만으로 열리게 한다
export default defineConfig({ plugins: [react(), viteSingleFile()] })
