import { spawn, type ChildProcess } from 'node:child_process'
import type { WebContents } from 'electron'
import treeKill from 'tree-kill'

interface RunningProcess {
	process: ChildProcess
	executionId: string
	sender: WebContents
}

export class ProcessManager {
	private processes = new Map<string, RunningProcess>()

	run(
		data: { workspaceId: string; commandId: string; script: string; cwd: string },
		sender: WebContents,
	) {
		const executionId = crypto.randomUUID()

		const child = spawn(data.script, {
			cwd: data.cwd,
			shell: true,
			env: { ...process.env, FORCE_COLOR: '1' },
		})

		this.processes.set(executionId, { process: child, executionId, sender })

		child.stdout?.on('data', (chunk: Buffer) => {
			if (!sender.isDestroyed()) {
				sender.send('command:output', { executionId, data: chunk.toString() })
			}
		})

		child.stderr?.on('data', (chunk: Buffer) => {
			if (!sender.isDestroyed()) {
				sender.send('command:output', { executionId, data: chunk.toString() })
			}
		})

		child.on('close', (exitCode) => {
			this.processes.delete(executionId)
			if (!sender.isDestroyed()) {
				sender.send('command:exit', { executionId, exitCode })
			}
		})

		return {
			id: executionId,
			commandId: data.commandId,
			workspaceId: data.workspaceId,
			status: 'running' as const,
			pid: child.pid,
			startedAt: Date.now(),
		}
	}

	stop(executionId: string) {
		const entry = this.processes.get(executionId)
		if (entry?.process.pid) {
			treeKill(entry.process.pid, 'SIGTERM')
		}
	}

	killAll() {
		for (const [, entry] of this.processes) {
			if (entry.process.pid) {
				treeKill(entry.process.pid, 'SIGTERM')
			}
		}
		this.processes.clear()
	}
}
