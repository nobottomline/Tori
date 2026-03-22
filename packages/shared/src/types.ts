export interface Workspace {
	id: string
	name: string
	path: string
	icon?: string
	commands: Command[]
	detectedProjects: ProjectDetection[]
	createdAt: number
	updatedAt: number
}

export interface Command {
	id: string
	name: string
	script: string
	cwd?: string
	env?: Record<string, string>
	group?: string
	icon?: string
	color?: CommandColor
	autoDetected: boolean
}

export interface CommandExecution {
	id: string
	commandId: string
	workspaceId: string
	status: ExecutionStatus
	pid?: number
	startedAt: number
	finishedAt?: number
	exitCode?: number | null
}

export type ExecutionStatus = 'running' | 'success' | 'error' | 'stopped'

export type CommandColor = 'blue' | 'green' | 'orange' | 'red' | 'purple' | 'gray'

export interface ProjectDetection {
	type: ProjectType
	path: string
	name: string
	confidence: number
	suggestedCommands: Command[]
}

export type ProjectType =
	| 'nextjs'
	| 'react'
	| 'vue'
	| 'svelte'
	| 'angular'
	| 'astro'
	| 'node'
	| 'rust'
	| 'go'
	| 'python'
	| 'docker'
	| 'deno'
	| 'bun'
	| 'unknown'

export interface ToriConfig {
	theme: 'light' | 'dark' | 'system'
	terminalFontSize: number
	terminalFontFamily: string
	maxLogLines: number
	scanDepth: number
}

export interface IpcChannels {
	// Workspace
	'workspace:list': () => Workspace[]
	'workspace:create': (data: { name: string; path: string }) => Workspace
	'workspace:update': (data: Partial<Workspace> & { id: string }) => Workspace
	'workspace:delete': (id: string) => void
	'workspace:open-folder': () => string | null

	// Commands
	'command:run': (data: { workspaceId: string; commandId: string }) => CommandExecution
	'command:stop': (executionId: string) => void
	'command:run-group': (data: { workspaceId: string; group: string }) => CommandExecution[]

	// Scanner
	'scanner:detect': (path: string) => ProjectDetection[]

	// Terminal
	'terminal:create': (data: { cwd: string }) => string
	'terminal:write': (data: { id: string; data: string }) => void
	'terminal:resize': (data: { id: string; cols: number; rows: number }) => void
	'terminal:close': (id: string) => void

	// App
	'app:get-config': () => ToriConfig
	'app:set-config': (config: Partial<ToriConfig>) => void
}
