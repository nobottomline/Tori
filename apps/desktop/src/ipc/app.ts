import type { Dialog, IpcMain } from 'electron'
import type { ToriConfig } from '@tori/shared'
import { DEFAULT_CONFIG } from '@tori/shared'

let config: ToriConfig = { ...DEFAULT_CONFIG }

export function registerAppHandlers(ipcMain: IpcMain, _dialog: Dialog) {
	ipcMain.handle('app:get-config', (): ToriConfig => {
		return config
	})

	ipcMain.handle('app:set-config', (_, partial: Partial<ToriConfig>) => {
		config = { ...config, ...partial }
		return config
	})
}
