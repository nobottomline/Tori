import { resolve } from 'node:path'
import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
	main: {
		plugins: [externalizeDepsPlugin({ exclude: ['@tori/shared', '@tori/detectors'] })],
		build: {
			rollupOptions: {
				input: {
					index: resolve(__dirname, 'src/main.ts'),
				},
			},
		},
	},
	preload: {
		plugins: [externalizeDepsPlugin({ exclude: ['@tori/shared'] })],
		build: {
			rollupOptions: {
				input: {
					index: resolve(__dirname, 'src/preload.ts'),
				},
			},
		},
	},
	renderer: {
		root: resolve(__dirname, '../web'),
		build: {
			outDir: resolve(__dirname, 'out/renderer'),
			rollupOptions: {
				input: {
					index: resolve(__dirname, '../web/index.html'),
				},
			},
		},
		plugins: [react(), tailwindcss()],
		resolve: {
			alias: {
				'@': resolve(__dirname, '../web/src'),
			},
		},
	},
})
