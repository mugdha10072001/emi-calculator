import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// import devtools from '@vitejs/devtools'   ← delete

export default defineConfig({
  plugins: [react() /*, devtools() ← delete */],
})