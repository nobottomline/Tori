import { create } from 'zustand'
import type { Workspace } from '@tori/shared'

interface WorkspaceState {
	workspaces: Workspace[]
	activeWorkspaceId: string | null

	loadWorkspaces: () => Promise<void>
	addWorkspace: (name: string, path: string) => Promise<void>
	removeWorkspace: (id: string) => Promise<void>
	setActiveWorkspace: (id: string) => void
}

export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
	workspaces: [],
	activeWorkspaceId: null,

	loadWorkspaces: async () => {
		const workspaces = await window.tori?.listWorkspaces()
		if (workspaces) {
			set({ workspaces })
			if (!get().activeWorkspaceId && workspaces.length > 0) {
				set({ activeWorkspaceId: workspaces[0]?.id ?? null })
			}
		}
	},

	addWorkspace: async (name, path) => {
		const workspace = await window.tori?.createWorkspace({ name, path })
		if (workspace) {
			set((state) => ({
				workspaces: [workspace, ...state.workspaces],
				activeWorkspaceId: workspace.id,
			}))
		}
	},

	removeWorkspace: async (id) => {
		await window.tori?.deleteWorkspace(id)
		set((state) => ({
			workspaces: state.workspaces.filter((w) => w.id !== id),
			activeWorkspaceId: state.activeWorkspaceId === id ? null : state.activeWorkspaceId,
		}))
	},

	setActiveWorkspace: (id) => {
		set({ activeWorkspaceId: id })
	},
}))
