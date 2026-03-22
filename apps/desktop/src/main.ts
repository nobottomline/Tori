import { join } from 'node:path'
import { BrowserWindow, app, ipcMain, dialog, nativeTheme } from 'electron'
import { APP_NAME } from '@tori/shared'
import { registerWorkspaceHandlers } from './ipc/workspace'
import { registerCommandHandlers } from './ipc/commands'
import { registerScannerHandlers } from './ipc/scanner'
import { registerTerminalHandlers } from './ipc/terminal'
import { registerAppHandlers } from './ipc/app'

let mainWindow: BrowserWindow | null = null

function createWindow() {
	mainWindow = new BrowserWindow({
		width: 1200,
		height: 800,
		minWidth: 800,
		minHeight: 600,
		titleBarStyle: 'hiddenInset',
		trafficLightPosition: { x: 16, y: 16 },
		title: APP_NAME,
		backgroundColor: nativeTheme.shouldUseDarkColors ? '#141414' : '#ffffff',
		show: false,
		webPreferences: {
			preload: join(__dirname, '../preload/index.mjs'),
			contextIsolation: true,
			nodeIntegration: false,
			sandbox: false,
		},
	})

	mainWindow.on('ready-to-show', () => {
		mainWindow?.show()
	})

	if (process.env.ELECTRON_RENDERER_URL) {
		mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL)
	} else {
		mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
	}
}

app.whenReady().then(() => {
	registerWorkspaceHandlers(ipcMain)
	registerCommandHandlers(ipcMain)
	registerScannerHandlers(ipcMain)
	registerTerminalHandlers(ipcMain)
	registerAppHandlers(ipcMain, dialog)

	createWindow()

	app.on('activate', () => {
		if (BrowserWindow.getAllWindows().length === 0) {
			createWindow()
		}
	})
})

app.on('window-all-closed', () => {
	if (process.platform !== 'darwin') {
		app.quit()
	}
})
