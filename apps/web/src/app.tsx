import { useEffect, useState } from 'react'
import { Titlebar } from './components/titlebar/titlebar'
import { Sidebar } from './components/sidebar/sidebar'
import { MainContent } from './components/main-content'
import { CommandPalette } from './components/command-palette/command-palette'
import { useWorkspaceStore } from './stores/workspace-store'
import { useThemeStore } from './stores/theme-store'
import { useConfigStore } from './stores/config-store'

export function App() {
	const [commandPaletteOpen, setCommandPaletteOpen] = useState(false)
	const loadWorkspaces = useWorkspaceStore((s) => s.loadWorkspaces)
	const loadConfig = useConfigStore((s) => s.loadConfig)
	const theme = useThemeStore((s) => s.theme)

	useEffect(() => {
		loadWorkspaces()
		loadConfig()
	}, [loadWorkspaces, loadConfig])

	useEffect(() => {
		const root = document.documentElement
		if (theme === 'dark') {
			root.classList.add('dark')
		} else {
			root.classList.remove('dark')
		}
	}, [theme])

	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
				e.preventDefault()
				setCommandPaletteOpen((prev) => !prev)
			}
		}
		window.addEventListener('keydown', handleKeyDown)
		return () => window.removeEventListener('keydown', handleKeyDown)
	}, [])

	return (
		<div className="flex h-screen flex-col overflow-hidden bg-background text-foreground">
			<Titlebar onCommandPalette={() => setCommandPaletteOpen(true)} />
			<div className="flex flex-1 overflow-hidden">
				<Sidebar />
				<MainContent />
			</div>
			<CommandPalette open={commandPaletteOpen} onOpenChange={setCommandPaletteOpen} />
		</div>
	)
}
