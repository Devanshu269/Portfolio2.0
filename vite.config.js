import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH 
    ? `/Portfolio2.0/${process.env.VITE_BASE_PATH}/` 
    : '/Portfolio2.0/'
})
