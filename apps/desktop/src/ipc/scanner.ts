import type { IpcMain } from 'electron'
import { scanDirectory } from '@tori/detectors'

export function registerScannerHandlers(ipcMain: IpcMain) {
	ipcMain.handle('scanner:detect', async (_, path: string) => {
		return scanDirectory(path)
	})
}
