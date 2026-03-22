import { Play, Square, Loader2 } from 'lucide-react'
import { cn } from '@tori/ui'
import type { Command, CommandExecution } from '@tori/shared'

interface CommandCardProps {
	command: Command
	execution: CommandExecution | null
	onRun: () => void
	onStop: (executionId: string) => void
}

export function CommandCard({ command, execution, onRun, onStop }: CommandCardProps) {
	const isRunning = execution?.status === 'running'

	return (
		<div
			className={cn(
				'group flex items-center gap-3 rounded-lg border border-border bg-card p-3 transition-colors hover:border-border/80 hover:bg-card/80',
				isRunning && 'border-success/30 bg-success/5',
			)}
		>
			<button
				type="button"
				onClick={() => {
					if (isRunning && execution) {
						onStop(execution.id)
					} else {
						onRun()
					}
				}}
				className={cn(
					'flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition-colors',
					isRunning
						? 'bg-success/10 text-success hover:bg-success/20'
						: 'bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
				)}
			>
				{isRunning ? (
					<Square className="h-3.5 w-3.5" />
				) : (
					<Play className="h-3.5 w-3.5" />
				)}
			</button>

			<div className="min-w-0 flex-1">
				<div className="flex items-center gap-2">
					<span className="truncate text-[13px] font-medium">{command.name}</span>
					{command.autoDetected && (
						<span className="shrink-0 rounded bg-info/10 px-1 py-0.5 text-[9px] font-medium uppercase text-info">
							auto
						</span>
					)}
					{isRunning && (
						<Loader2 className="h-3 w-3 shrink-0 animate-spin text-success" />
					)}
				</div>
				<span className="block truncate text-[11px] font-mono text-muted-foreground">
					{command.script}
				</span>
			</div>
		</div>
	)
}
