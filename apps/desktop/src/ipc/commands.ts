import type { IpcMain } from 'electron'
import { ProcessManager } from '../services/process-manager'

const processManager = new ProcessManager()

export function registerCommandHandlers(ipcMain: IpcMain) {
	ipcMain.handle(
		'command:run',
		(event, data: { workspaceId: string; commandId: string; script: string; cwd: string }) => {
			return processManager.run(data, event.sender)
		},
	)

	ipcMain.handle('command:stop', (_, executionId: string) => {
		processManager.stop(executionId)
	})
}
