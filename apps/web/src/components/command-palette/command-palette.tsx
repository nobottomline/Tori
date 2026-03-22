import { Command } from 'cmdk'
import { FolderOpen, Play, Settings, Moon, Sun } from 'lucide-react'
import { useWorkspaceStore } from '../../stores/workspace-store'
import { useThemeStore } from '../../stores/theme-store'

interface CommandPaletteProps {
	open: boolean
	onOpenChange: (open: boolean) => void
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
	const workspaces = useWorkspaceStore((s) => s.workspaces)
	const setActive = useWorkspaceStore((s) => s.setActiveWorkspace)
	const addWorkspace = useWorkspaceStore((s) => s.addWorkspace)
	const toggleTheme = useThemeStore((s) => s.toggleTheme)
	const theme = useThemeStore((s) => s.theme)

	if (!open) return null

	const handleOpenFolder = async () => {
		const path = await window.tori?.openFolder()
		if (path) {
			const name = path.split('/').pop() ?? path
			addWorkspace(name, path)
		}
		onOpenChange(false)
	}

	return (
		<div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh]">
			{/* Backdrop */}
			<div
				className="absolute inset-0 bg-background/60 backdrop-blur-sm"
				onClick={() => onOpenChange(false)}
				onKeyDown={() => {}}
				role="presentation"
			/>

			{/* Dialog */}
			<Command
				className="relative w-full max-w-lg overflow-hidden rounded-xl border border-border bg-popover shadow-2xl"
				onKeyDown={(e) => {
					if (e.key === 'Escape') onOpenChange(false)
				}}
			>
				<Command.Input
					placeholder="Type a command or search..."
					className="h-11 w-full border-b border-border bg-transparent px-4 text-sm text-foreground outline-none placeholder:text-muted-foreground"
					autoFocus
				/>
				<Command.List className="max-h-72 overflow-auto p-2">
					<Command.Empty className="py-6 text-center text-sm text-muted-foreground">
						No results found.
					</Command.Empty>

					<Command.Group heading="Actions" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted-foreground">
						<Command.Item
							onSelect={handleOpenFolder}
							className="flex h-9 cursor-pointer items-center gap-2.5 rounded-md px-2 text-sm text-popover-foreground aria-selected:bg-accent"
						>
							<FolderOpen className="h-4 w-4 text-muted-foreground" />
							Open Folder
						</Command.Item>
						<Command.Item
							onSelect={() => {
								toggleTheme()
								onOpenChange(false)
							}}
							className="flex h-9 cursor-pointer items-center gap-2.5 rounded-md px-2 text-sm text-popover-foreground aria-selected:bg-accent"
						>
							{theme === 'dark' ? (
								<Sun className="h-4 w-4 text-muted-foreground" />
							) : (
								<Moon className="h-4 w-4 text-muted-foreground" />
							)}
							Toggle Theme
						</Command.Item>
					</Command.Group>

					{workspaces.length > 0 && (
						<Command.Group heading="Workspaces" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted-foreground">
							{workspaces.map((ws) => (
								<Command.Item
									key={ws.id}
									onSelect={() => {
										setActive(ws.id)
										onOpenChange(false)
									}}
									className="flex h-9 cursor-pointer items-center gap-2.5 rounded-md px-2 text-sm text-popover-foreground aria-selected:bg-accent"
								>
									<Play className="h-4 w-4 text-muted-foreground" />
									{ws.name}
								</Command.Item>
							))}
						</Command.Group>
					)}
				</Command.List>
			</Command>
		</div>
	)
}
