import { cn } from '../lib/utils'

interface KbdProps {
	children: string
	className?: string
}

export function Kbd({ children, className }: KbdProps) {
	return (
		<kbd
			className={cn(
				'inline-flex h-5 items-center rounded border border-border bg-muted px-1 text-[10px] font-medium text-muted-foreground',
				className,
			)}
		>
			{children}
		</kbd>
	)
}
