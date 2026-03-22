import { Search } from 'lucide-react'
import { Kbd } from '@tori/ui'

interface TitlebarProps {
	onCommandPalette: () => void
}

export function Titlebar({ onCommandPalette }: TitlebarProps) {
	const isMac = window.tori?.platform === 'darwin'

	return (
		<header className="titlebar-drag flex h-12 shrink-0 items-center border-b border-sidebar-border bg-sidebar">
			{/* Traffic light spacer on macOS */}
			{isMac && <div className="w-[78px] shrink-0" />}

			{/* App title */}
			<div className="flex flex-1 items-center justify-center">
				<button
					type="button"
					onClick={onCommandPalette}
					className="titlebar-no-drag flex h-7 w-64 items-center gap-2 rounded-md border border-border bg-background/50 px-3 text-xs text-muted-foreground transition-colors hover:bg-background"
				>
					<Search className="h-3.5 w-3.5" />
					<span className="flex-1 text-left">Search commands...</span>
					<Kbd>{isMac ? '⌘K' : 'Ctrl+K'}</Kbd>
				</button>
			</div>

			{/* Right spacer */}
			<div className="w-[78px] shrink-0" />
		</header>
	)
}
