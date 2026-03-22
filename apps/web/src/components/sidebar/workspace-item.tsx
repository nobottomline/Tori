import { Folder, MoreHorizontal, Trash2, Pencil } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { cn } from '@tori/ui'
import type { Workspace } from '@tori/shared'
import { useWorkspaceStore } from '../../stores/workspace-store'

interface WorkspaceItemProps {
	workspace: Workspace
	isActive: boolean
	onSelect: () => void
}

export function WorkspaceItem({ workspace, isActive, onSelect }: WorkspaceItemProps) {
	const [menuOpen, setMenuOpen] = useState(false)
	const menuRef = useRef<HTMLDivElement>(null)
	const removeWorkspace = useWorkspaceStore((s) => s.removeWorkspace)

	useEffect(() => {
		if (!menuOpen) return
		const handleClick = (e: MouseEvent) => {
			if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
				setMenuOpen(false)
			}
		}
		document.addEventListener('mousedown', handleClick)
		return () => document.removeEventListener('mousedown', handleClick)
	}, [menuOpen])

	return (
		<div className="group relative">
			<button
				type="button"
				onClick={onSelect}
				className={cn(
					'flex h-8 w-full items-center gap-2.5 rounded-md px-2.5 text-[13px] transition-colors',
					isActive
						? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
						: 'text-sidebar-foreground hover:bg-sidebar-accent/50',
				)}
			>
				<Folder className="h-4 w-4 shrink-0 text-sidebar-muted" />
				<span className="truncate">{workspace.name}</span>
			</button>

			<button
				type="button"
				onClick={(e) => {
					e.stopPropagation()
					setMenuOpen(!menuOpen)
				}}
				className="absolute right-1.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded opacity-0 transition-opacity hover:bg-sidebar-accent group-hover:opacity-100"
			>
				<MoreHorizontal className="h-3.5 w-3.5 text-sidebar-muted" />
			</button>

			{menuOpen && (
				<div
					ref={menuRef}
					className="absolute right-0 top-full z-50 mt-1 w-40 rounded-lg border border-border bg-popover p-1 shadow-lg"
				>
					<button
						type="button"
						className="flex h-7 w-full items-center gap-2 rounded-md px-2 text-xs text-popover-foreground transition-colors hover:bg-accent"
						onClick={() => setMenuOpen(false)}
					>
						<Pencil className="h-3.5 w-3.5" />
						Rename
					</button>
					<button
						type="button"
						className="flex h-7 w-full items-center gap-2 rounded-md px-2 text-xs text-destructive transition-colors hover:bg-destructive/10"
						onClick={() => {
							removeWorkspace(workspace.id)
							setMenuOpen(false)
						}}
					>
						<Trash2 className="h-3.5 w-3.5" />
						Delete
					</button>
				</div>
			)}
		</div>
	)
}
