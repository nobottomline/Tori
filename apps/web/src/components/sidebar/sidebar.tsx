import { Plus, FolderOpen, Settings, ChevronRight } from 'lucide-react'
import { ScrollArea, cn } from '@tori/ui'
import { useWorkspaceStore } from '../../stores/workspace-store'
import { useNavigationStore } from '../../stores/navigation-store'
import { WorkspaceItem } from './workspace-item'

export function Sidebar() {
	const workspaces = useWorkspaceStore((s) => s.workspaces)
	const activeId = useWorkspaceStore((s) => s.activeWorkspaceId)
	const setActive = useWorkspaceStore((s) => s.setActiveWorkspace)
	const addWorkspace = useWorkspaceStore((s) => s.addWorkspace)
	const view = useNavigationStore((s) => s.view)
	const setView = useNavigationStore((s) => s.setView)

	const handleOpenFolder = async () => {
		const path = await window.tori?.openFolder()
		if (path) {
			const name = path.split('/').pop() ?? path
			addWorkspace(name, path)
		}
	}

	return (
		<aside className="flex w-[260px] shrink-0 flex-col border-r border-sidebar-border bg-sidebar">
			{/* Actions */}
			<div className="flex flex-col gap-0.5 p-3">
				<button
					type="button"
					onClick={handleOpenFolder}
					className="flex h-8 items-center gap-2.5 rounded-md px-2.5 text-[13px] text-sidebar-foreground transition-colors hover:bg-sidebar-accent"
				>
					<Plus className="h-4 w-4 text-sidebar-muted" />
					New workspace
				</button>
				<button
					type="button"
					onClick={handleOpenFolder}
					className="flex h-8 items-center gap-2.5 rounded-md px-2.5 text-[13px] text-sidebar-foreground transition-colors hover:bg-sidebar-accent"
				>
					<FolderOpen className="h-4 w-4 text-sidebar-muted" />
					Open folder
				</button>
			</div>

			{/* Workspace list */}
			<div className="px-3 pb-1.5">
				<span className="text-[11px] font-medium uppercase tracking-wider text-sidebar-muted">
					Workspaces
				</span>
			</div>

			<ScrollArea className="flex-1 px-1.5">
				<div className="flex flex-col gap-0.5">
					{workspaces.map((ws) => (
						<WorkspaceItem
							key={ws.id}
							workspace={ws}
							isActive={ws.id === activeId}
							onSelect={() => setActive(ws.id)}
						/>
					))}

					{workspaces.length === 0 && (
						<div className="px-3 py-8 text-center text-xs text-sidebar-muted">
							No workspaces yet.
							<br />
							Open a folder to get started.
						</div>
					)}
				</div>
			</ScrollArea>

			{/* Footer */}
			<div className="border-t border-sidebar-border p-2">
				<button
					type="button"
					onClick={() => setView(view === 'settings' ? 'workspaces' : 'settings')}
					className={cn(
						'flex h-8 w-full items-center gap-2.5 rounded-md px-2.5 text-[13px] transition-colors',
						view === 'settings'
							? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
							: 'text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-foreground',
					)}
				>
					<Settings className="h-4 w-4" />
					Settings
					<ChevronRight className="ml-auto h-3.5 w-3.5" />
				</button>
			</div>
		</aside>
	)
}
