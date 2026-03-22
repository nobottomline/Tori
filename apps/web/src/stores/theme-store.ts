import { create } from 'zustand'

interface ThemeState {
	theme: 'light' | 'dark'
	toggleTheme: () => void
	setTheme: (theme: 'light' | 'dark') => void
}

export const useThemeStore = create<ThemeState>((set) => ({
	theme: window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',

	toggleTheme: () =>
		set((state) => ({
			theme: state.theme === 'dark' ? 'light' : 'dark',
		})),

	setTheme: (theme) => set({ theme }),
}))
