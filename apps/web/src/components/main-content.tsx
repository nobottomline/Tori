import { FolderOpen } from 'lucide-react'
import { Button } from '@tori/ui'
import { useWorkspaceStore } from '../stores/workspace-store'
import { useNavigationStore } from '../stores/navigation-store'
import { WorkspaceView } from './workspace-view'
import { SettingsView } from './settings/settings-view'

export function MainContent() {
	const activeId = useWorkspaceStore((s) => s.activeWorkspaceId)
	const workspaces = useWorkspaceStore((s) => s.workspaces)
	const addWorkspace = useWorkspaceStore((s) => s.addWorkspace)
	const view = useNavigationStore((s) => s.view)
	const active = workspaces.find((w) => w.id === activeId)

	if (view === 'settings') {
		return <SettingsView />
	}

	const handleOpenFolder = async () => {
		const path = await window.tori?.openFolder()
		if (path) {
			const name = path.split('/').pop() ?? path
			addWorkspace(name, path)
		}
	}

	if (!active) {
		return (
			<main className="flex flex-1 flex-col items-center justify-center gap-6">
				<div className="flex flex-col items-center gap-3">
					<div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
						<FolderOpen className="h-8 w-8 text-muted-foreground" />
					</div>
					<h1 className="text-2xl font-semibold tracking-tight">Welcome to Tori</h1>
					<p className="text-sm text-muted-foreground">
						Open a folder or select a workspace to get started
					</p>
				</div>
				<Button variant="outline" size="lg" onClick={handleOpenFolder}>
					<FolderOpen className="h-4 w-4" />
					Open Folder
				</Button>
			</main>
		)
	}

	return <WorkspaceView workspace={active} />
}
