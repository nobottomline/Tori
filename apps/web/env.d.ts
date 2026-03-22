/// <reference types="vite/client" />

import type { ToriAPI } from '@tori/desktop/src/preload'

declare global {
	interface Window {
		tori: ToriAPI
	}
}
