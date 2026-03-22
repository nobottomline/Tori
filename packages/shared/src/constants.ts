export const APP_NAME = 'Tori'
export const APP_VERSION = '0.1.0'

export const DEFAULT_CONFIG = {
	theme: 'system' as const,
	terminalFontSize: 13,
	terminalFontFamily: 'JetBrains Mono, Menlo, Monaco, Consolas, monospace',
	maxLogLines: 10_000,
	scanDepth: 4,
}

export const IGNORED_DIRECTORIES = new Set([
	'node_modules',
	'.git',
	'.svn',
	'target',
	'__pycache__',
	'.venv',
	'venv',
	'.next',
	'.nuxt',
	'dist',
	'build',
	'out',
	'.turbo',
	'.cache',
	'vendor',
	'Pods',
])
