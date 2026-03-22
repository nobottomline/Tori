import type { IpcMain } from 'electron'
import type { Workspace } from '@tori/shared'
import { WorkspaceStore } from '../services/workspace-store'

const store = new WorkspaceStore()

export function registerWorkspaceHandlers(ipcMain: IpcMain) {
	ipcMain.handle('workspace:list', (): Workspace[] => {
		return store.list()
	})

	ipcMain.handle('workspace:create', (_, data: { name: string; path: string }): Workspace => {
		return store.create(data.name, data.path)
	})

	ipcMain.handle(
		'workspace:update',
		(_, data: Partial<Workspace> & { id: string }): Workspace => {
			return store.update(data.id, data)
		},
	)

	ipcMain.handle('workspace:delete', (_, id: string): void => {
		store.delete(id)
	})

	ipcMain.handle('workspace:open-folder', async (event): Promise<string | null> => {
		const { dialog, BrowserWindow } = await import('electron')
		const win = BrowserWindow.fromWebContents(event.sender)
		if (!win) return null

		const result = await dialog.showOpenDialog(win, {
			properties: ['openDirectory'],
			title: 'Select Project Folder',
		})

		if (result.canceled || result.filePaths.length === 0) return null
		return result.filePaths[0] ?? null
	})
}
