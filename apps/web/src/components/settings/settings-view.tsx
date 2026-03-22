import { ArrowLeft, Monitor, Moon, Sun, Palette, Terminal, FolderSearch } from 'lucide-react'
import { Button, ScrollArea } from '@tori/ui'
import { useThemeStore } from '../../stores/theme-store'
import { useNavigationStore } from '../../stores/navigation-store'
import { useConfigStore } from '../../stores/config-store'

export function SettingsView() {
	const theme = useThemeStore((s) => s.theme)
	const setTheme = useThemeStore((s) => s.setTheme)
	const goBack = useNavigationStore((s) => s.setView)
	const config = useConfigStore((s) => s.config)
	const updateConfig = useConfigStore((s) => s.updateConfig)

	return (
		<main className="flex flex-1 flex-col overflow-hidden">
			{/* Header */}
			<div className="flex h-11 items-center gap-3 border-b border-border px-4">
				<button
					type="button"
					onClick={() => goBack('workspaces')}
					className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
				>
					<ArrowLeft className="h-4 w-4" />
				</button>
				<h2 className="text-sm font-semibold">Settings</h2>
			</div>

			<ScrollArea className="flex-1">
				<div className="mx-auto max-w-xl space-y-8 p-6">
					{/* Appearance */}
					<section>
						<div className="mb-4 flex items-center gap-2">
							<Palette className="h-4 w-4 text-muted-foreground" />
							<h3 className="text-[13px] font-semibold">Appearance</h3>
						</div>

						<div className="space-y-3">
							<div className="flex items-center justify-between rounded-lg border border-border bg-card p-3">
								<div>
									<p className="text-[13px] font-medium">Theme</p>
									<p className="text-[11px] text-muted-foreground">
										Choose your preferred color scheme
									</p>
								</div>
								<div className="flex gap-1 rounded-lg border border-border bg-muted p-0.5">
									<ThemeButton
										active={theme === 'light'}
										onClick={() => setTheme('light')}
										icon={<Sun className="h-3.5 w-3.5" />}
										label="Light"
									/>
									<ThemeButton
										active={theme === 'dark'}
										onClick={() => setTheme('dark')}
										icon={<Moon className="h-3.5 w-3.5" />}
										label="Dark"
									/>
									<ThemeButton
										active={false}
										onClick={() => {
											const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
											setTheme(isDark ? 'dark' : 'light')
										}}
										icon={<Monitor className="h-3.5 w-3.5" />}
										label="System"
									/>
								</div>
							</div>
						</div>
					</section>

					{/* Terminal */}
					<section>
						<div className="mb-4 flex items-center gap-2">
							<Terminal className="h-4 w-4 text-muted-foreground" />
							<h3 className="text-[13px] font-semibold">Terminal</h3>
						</div>

						<div className="space-y-3">
							<SettingsRow
								label="Font size"
								description="Terminal font size in pixels"
							>
								<div className="flex items-center gap-2">
									<button
										type="button"
										onClick={() =>
											updateConfig({
												terminalFontSize: Math.max(10, config.terminalFontSize - 1),
											})
										}
										className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-xs transition-colors hover:bg-accent"
									>
										-
									</button>
									<span className="w-8 text-center text-[13px] font-mono">
										{config.terminalFontSize}
									</span>
									<button
										type="button"
										onClick={() =>
											updateConfig({
												terminalFontSize: Math.min(24, config.terminalFontSize + 1),
											})
										}
										className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-xs transition-colors hover:bg-accent"
									>
										+
									</button>
								</div>
							</SettingsRow>

							<SettingsRow
								label="Font family"
								description="Monospace font for terminal output"
							>
								<select
									value={config.terminalFontFamily}
									onChange={(e) =>
										updateConfig({ terminalFontFamily: e.target.value })
									}
									className="h-7 rounded-md border border-border bg-background px-2 text-[12px] outline-none focus:ring-1 focus:ring-ring"
								>
									<option value="JetBrains Mono, Menlo, Monaco, Consolas, monospace">
										JetBrains Mono
									</option>
									<option value="Fira Code, Menlo, Monaco, Consolas, monospace">
										Fira Code
									</option>
									<option value="Menlo, Monaco, Consolas, monospace">Menlo</option>
									<option value="SF Mono, Menlo, Monaco, Consolas, monospace">
										SF Mono
									</option>
								</select>
							</SettingsRow>

							<SettingsRow
								label="Max log lines"
								description="Maximum number of output lines to keep in memory"
							>
								<select
									value={config.maxLogLines}
									onChange={(e) =>
										updateConfig({ maxLogLines: Number(e.target.value) })
									}
									className="h-7 rounded-md border border-border bg-background px-2 text-[12px] outline-none focus:ring-1 focus:ring-ring"
								>
									<option value={1000}>1,000</option>
									<option value={5000}>5,000</option>
									<option value={10000}>10,000</option>
									<option value={50000}>50,000</option>
								</select>
							</SettingsRow>
						</div>
					</section>

					{/* Scanner */}
					<section>
						<div className="mb-4 flex items-center gap-2">
							<FolderSearch className="h-4 w-4 text-muted-foreground" />
							<h3 className="text-[13px] font-semibold">Project Detection</h3>
						</div>

						<div className="space-y-3">
							<SettingsRow
								label="Scan depth"
								description="How many folder levels deep to scan for projects"
							>
								<div className="flex items-center gap-2">
									<button
										type="button"
										onClick={() =>
											updateConfig({
												scanDepth: Math.max(1, config.scanDepth - 1),
											})
										}
										className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-xs transition-colors hover:bg-accent"
									>
										-
									</button>
									<span className="w-8 text-center text-[13px] font-mono">
										{config.scanDepth}
									</span>
									<button
										type="button"
										onClick={() =>
											updateConfig({
												scanDepth: Math.min(8, config.scanDepth + 1),
											})
										}
										className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-xs transition-colors hover:bg-accent"
									>
										+
									</button>
								</div>
							</SettingsRow>
						</div>
					</section>

					{/* About */}
					<section className="border-t border-border pt-6">
						<p className="text-[11px] text-muted-foreground">
							Tori v0.1.0 — Developer workspace & command runner
						</p>
					</section>
				</div>
			</ScrollArea>
		</main>
	)
}

function ThemeButton({
	active,
	onClick,
	icon,
	label,
}: {
	active: boolean
	onClick: () => void
	icon: React.ReactNode
	label: string
}) {
	return (
		<button
			type="button"
			onClick={onClick}
			className={`flex h-7 items-center gap-1.5 rounded-md px-2.5 text-[11px] font-medium transition-colors ${
				active
					? 'bg-background text-foreground shadow-sm'
					: 'text-muted-foreground hover:text-foreground'
			}`}
		>
			{icon}
			{label}
		</button>
	)
}

function SettingsRow({
	label,
	description,
	children,
}: {
	label: string
	description: string
	children: React.ReactNode
}) {
	return (
		<div className="flex items-center justify-between rounded-lg border border-border bg-card p-3">
			<div>
				<p className="text-[13px] font-medium">{label}</p>
				<p className="text-[11px] text-muted-foreground">{description}</p>
			</div>
			{children}
		</div>
	)
}
