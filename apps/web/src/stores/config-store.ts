import { create } from 'zustand'
import type { ToriConfig } from '@tori/shared'
import { DEFAULT_CONFIG } from '@tori/shared'

interface ConfigState {
	config: ToriConfig
	loadConfig: () => Promise<void>
	updateConfig: (partial: Partial<ToriConfig>) => Promise<void>
}

export const useConfigStore = create<ConfigState>((set, get) => ({
	config: { ...DEFAULT_CONFIG },

	loadConfig: async () => {
		const config = await window.tori?.getConfig()
		if (config) set({ config })
	},

	updateConfig: async (partial) => {
		const updated = { ...get().config, ...partial }
		set({ config: updated })
		await window.tori?.setConfig(partial)
	},
}))
