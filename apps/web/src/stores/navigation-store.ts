import { create } from 'zustand'

type View = 'workspaces' | 'settings'

interface NavigationState {
	view: View
	setView: (view: View) => void
}

export const useNavigationStore = create<NavigationState>((set) => ({
	view: 'workspaces',
	setView: (view) => set({ view }),
}))
