import { contextBridge, ipcRenderer } from 'electron'

const api = {
	// Workspace
	listWorkspaces: () => ipcRenderer.invoke('workspace:list'),
	createWorkspace: (data: { name: string; path: string }) =>
		ipcRenderer.invoke('workspace:create', data),
	updateWorkspace: (data: { id: string; [key: string]: unknown }) =>
		ipcRenderer.invoke('workspace:update', data),
	deleteWorkspace: (id: string) => ipcRenderer.invoke('workspace:delete', id),
	openFolder: () => ipcRenderer.invoke('workspace:open-folder'),

	// Commands
	runCommand: (data: {
		workspaceId: string
		commandId: string
		script: string
		cwd: string
	}) => ipcRenderer.invoke('command:run', data),
	stopCommand: (executionId: string) => ipcRenderer.invoke('command:stop', executionId),
	runGroup: (data: { workspaceId: string; group: string }) =>
		ipcRenderer.invoke('command:run-group', data),

	// Scanner
	detectProjects: (path: string) => ipcRenderer.invoke('scanner:detect', path),

	// Terminal
	createTerminal: (data: { cwd: string }) => ipcRenderer.invoke('terminal:create', data),
	writeTerminal: (data: { id: string; data: string }) =>
		ipcRenderer.invoke('terminal:write', data),
	resizeTerminal: (data: { id: string; cols: number; rows: number }) =>
		ipcRenderer.invoke('terminal:resize', data),
	closeTerminal: (id: string) => ipcRenderer.invoke('terminal:close', id),

	// Terminal events
	onTerminalData: (callback: (data: { id: string; data: string }) => void) => {
		const handler = (_event: unknown, data: { id: string; data: string }) => callback(data)
		ipcRenderer.on('terminal:data', handler)
		return () => ipcRenderer.removeListener('terminal:data', handler)
	},

	// Command events
	onCommandOutput: (callback: (data: { executionId: string; data: string }) => void) => {
		const handler = (_event: unknown, data: { executionId: string; data: string }) =>
			callback(data)
		ipcRenderer.on('command:output', handler)
		return () => ipcRenderer.removeListener('command:output', handler)
	},
	onCommandExit: (
		callback: (data: { executionId: string; exitCode: number | null }) => void,
	) => {
		const handler = (
			_event: unknown,
			data: { executionId: string; exitCode: number | null },
		) => callback(data)
		ipcRenderer.on('command:exit', handler)
		return () => ipcRenderer.removeListener('command:exit', handler)
	},

	// App
	getConfig: () => ipcRenderer.invoke('app:get-config'),
	setConfig: (config: Record<string, unknown>) => ipcRenderer.invoke('app:set-config', config),

	// Platform info
	platform: process.platform,
}

contextBridge.exposeInMainWorld('tori', api)

export type ToriAPI = typeof api
