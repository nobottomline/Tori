import type { ReactNode } from 'react'
import { cn } from '../lib/utils'

interface TooltipProps {
	content: string
	children: ReactNode
	className?: string
}

export function Tooltip({ content, children, className }: TooltipProps) {
	return (
		<div className={cn('group relative inline-flex', className)}>
			{children}
			<div className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-1.5 -translate-x-1/2 rounded-md bg-popover px-2 py-1 text-xs text-popover-foreground opacity-0 shadow-md transition-opacity group-hover:opacity-100">
				{content}
			</div>
		</div>
	)
}
