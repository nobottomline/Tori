import { useEffect, useState } from 'react'
import { Play, Square, RotateCcw, Zap, Layers } from 'lucide-react'
import { Button, ScrollArea, cn } from '@tori/ui'
import type { Workspace, ProjectDetection, Command, CommandExecution } from '@tori/shared'
import { CommandCard } from './command-list/command-card'
import { DetectedBadge } from './command-list/detected-badge'

interface WorkspaceViewProps {
	workspace: Workspace
}

export function WorkspaceView({ workspace }: WorkspaceViewProps) {
	const [detections, setDetections] = useState<ProjectDetection[]>([])
	const [executions, setExecutions] = useState<Map<string, CommandExecution>>(new Map())
	const [logs, setLogs] = useState<Map<string, string[]>>(new Map())
	const [activeLog, setActiveLog] = useState<string | null>(null)

	useEffect(() => {
		window.tori?.detectProjects(workspace.path).then(setDetections)
	}, [workspace.path])

	useEffect(() => {
		const unsubOutput = window.tori?.onCommandOutput(({ executionId, data }) => {
			setLogs((prev) => {
				const next = new Map(prev)
				const existing = next.get(executionId) ?? []
				next.set(executionId, [...existing, data])
				return next
			})
		})

		const unsubExit = window.tori?.onCommandExit(({ executionId, exitCode }) => {
			setExecutions((prev) => {
				const next = new Map(prev)
				const exec = next.get(executionId)
				if (exec) {
					next.set(executionId, {
						...exec,
						status: exitCode === 0 ? 'success' : 'error',
						exitCode,
						finishedAt: Date.now(),
					})
				}
				return next
			})
		})

		return () => {
			unsubOutput?.()
			unsubExit?.()
		}
	}, [])

	const allCommands: Command[] = [
		...workspace.commands,
		...detections.flatMap((d) => d.suggestedCommands),
	]

	const groups = new Map<string, Command[]>()
	for (const cmd of allCommands) {
		const group = cmd.group ?? 'other'
		const list = groups.get(group) ?? []
		list.push(cmd)
		groups.set(group, list)
	}

	const handleRunCommand = async (cmd: Command) => {
		const execution = await window.tori?.runCommand({
			workspaceId: workspace.id,
			commandId: cmd.id,
			script: cmd.script,
			cwd: cmd.cwd ?? workspace.path,
		})
		if (execution) {
			setExecutions((prev) => new Map(prev).set(execution.id, execution))
			setActiveLog(execution.id)
		}
	}

	const handleStopCommand = (executionId: string) => {
		window.tori?.stopCommand(executionId)
	}

	const groupOrder = ['dev', 'build', 'test', 'lint', 'deploy', 'other']
	const groupLabels: Record<string, string> = {
		dev: 'Development',
		build: 'Build',
		test: 'Testing',
		lint: 'Lint & Format',
		deploy: 'Deploy',
		other: 'Other',
	}

	const activeLogLines = activeLog ? logs.get(activeLog) ?? [] : []

	return (
		<main className="flex flex-1 flex-col overflow-hidden">
			{/* Header */}
			<div className="flex h-11 items-center justify-between border-b border-border px-4">
				<div className="flex items-center gap-3">
					<h2 className="text-sm font-semibold">{workspace.name}</h2>
					{detections.map((d) => (
						<DetectedBadge key={`${d.type}-${d.path}`} detection={d} />
					))}
				</div>
				<div className="flex items-center gap-1.5">
					<Button variant="ghost" size="sm">
						<Layers className="h-3.5 w-3.5" />
						Run All
					</Button>
				</div>
			</div>

			{/* Commands grid */}
			<ScrollArea className="flex-1 p-4">
				{allCommands.length === 0 ? (
					<div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
						<Zap className="mb-3 h-8 w-8" />
						<p className="text-sm">Scanning project...</p>
					</div>
				) : (
					<div className="flex flex-col gap-6">
						{groupOrder
							.filter((g) => groups.has(g))
							.map((groupKey) => (
								<div key={groupKey}>
									<h3 className="mb-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
										{groupLabels[groupKey] ?? groupKey}
									</h3>
									<div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-2">
										{groups.get(groupKey)?.map((cmd) => (
											<CommandCard
												key={cmd.id}
												command={cmd}
												onRun={() => handleRunCommand(cmd)}
												onStop={handleStopCommand}
												execution={
													[...executions.values()].find(
														(e) =>
															e.commandId === cmd.id &&
															e.status === 'running',
													) ?? null
												}
											/>
										))}
									</div>
								</div>
							))}
					</div>
				)}
			</ScrollArea>

			{/* Log panel */}
			{activeLog && (
				<div className="h-48 shrink-0 border-t border-border bg-[#0f0f0f]">
					<div className="flex h-8 items-center justify-between border-b border-border/50 px-3">
						<span className="text-[11px] font-medium text-muted-foreground">Output</span>
						<button
							type="button"
							onClick={() => setActiveLog(null)}
							className="text-[11px] text-muted-foreground hover:text-foreground"
						>
							Close
						</button>
					</div>
					<ScrollArea className="h-[calc(100%-2rem)] p-3 font-mono text-xs leading-5 text-[#a8a29e]">
						{activeLogLines.map((line, i) => (
							<div key={`${activeLog}-${i}`} className="whitespace-pre-wrap">
								{line}
							</div>
						))}
					</ScrollArea>
				</div>
			)}
		</main>
	)
}
