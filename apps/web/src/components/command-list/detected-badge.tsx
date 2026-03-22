import type { ProjectDetection } from '@tori/shared'

const typeLabels: Record<string, string> = {
	nextjs: 'Next.js',
	react: 'React',
	vue: 'Vue',
	svelte: 'Svelte',
	angular: 'Angular',
	astro: 'Astro',
	node: 'Node.js',
	rust: 'Rust',
	go: 'Go',
	python: 'Python',
	docker: 'Docker',
	deno: 'Deno',
	bun: 'Bun',
}

interface DetectedBadgeProps {
	detection: ProjectDetection
}

export function DetectedBadge({ detection }: DetectedBadgeProps) {
	const label = typeLabels[detection.type] ?? detection.type
	return (
		<span className="inline-flex items-center rounded-md bg-muted px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground">
			{label}
		</span>
	)
}
