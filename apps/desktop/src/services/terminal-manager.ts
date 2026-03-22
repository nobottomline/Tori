import type { WebContents } from 'electron'

// node-pty will be imported dynamically at runtime
// since it's a native module that needs to be loaded in the Electron main process
interface IPty {
	onData: (callback: (data: string) => void) => void
	onExit: (callback: (e: { exitCode: number }) => void) => void
	write: (data: string) => void
	resize: (cols: number, rows: number) => void
	kill: () => void
	pid: number
}

interface NodePtyModule {
	spawn: (
		file: string,
		args: string[],
		options: { name: string; cols: number; rows: number; cwd: string; env: NodeJS.ProcessEnv },
	) => IPty
}

let ptyModule: NodePtyModule | null = null

async function getPty(): Promise<NodePtyModule> {
	if (!ptyModule) {
		ptyModule = await import('node-pty')
	}
	return ptyModule
}

interface TerminalSession {
	pty: IPty
	sender: WebContents
}

export class TerminalManager {
	private sessions = new Map<string, TerminalSession>()

	async create(cwd: string, sender: WebContents): Promise<string> {
		const nodePty = await getPty()
		const id = crypto.randomUUID()
		const shell = process.platform === 'win32' ? 'powershell.exe' : process.env.SHELL ?? '/bin/zsh'

		const pty = nodePty.spawn(shell, [], {
			name: 'xterm-256color',
			cols: 80,
			rows: 24,
			cwd,
			env: process.env as NodeJS.ProcessEnv,
		})

		pty.onData((data: string) => {
			if (!sender.isDestroyed()) {
				sender.send('terminal:data', { id, data })
			}
		})

		pty.onExit(() => {
			this.sessions.delete(id)
		})

		this.sessions.set(id, { pty, sender })
		return id
	}

	write(id: string, data: string) {
		this.sessions.get(id)?.pty.write(data)
	}

	resize(id: string, cols: number, rows: number) {
		this.sessions.get(id)?.pty.resize(cols, rows)
	}

	close(id: string) {
		const session = this.sessions.get(id)
		if (session) {
			session.pty.kill()
			this.sessions.delete(id)
		}
	}

	closeAll() {
		for (const [id] of this.sessions) {
			this.close(id)
		}
	}
}
