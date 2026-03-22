import type { IpcMain } from 'electron'
import { TerminalManager } from '../services/terminal-manager'

const terminalManager = new TerminalManager()

export function registerTerminalHandlers(ipcMain: IpcMain) {
	ipcMain.handle('terminal:create', (event, data: { cwd: string }) => {
		return terminalManager.create(data.cwd, event.sender)
	})

	ipcMain.handle('terminal:write', (_, data: { id: string; data: string }) => {
		terminalManager.write(data.id, data.data)
	})

	ipcMain.handle('terminal:resize', (_, data: { id: string; cols: number; rows: number }) => {
		terminalManager.resize(data.id, data.cols, data.rows)
	})

	ipcMain.handle('terminal:close', (_, id: string) => {
		terminalManager.close(id)
	})
}
