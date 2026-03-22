import { type ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '../lib/utils'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	label: string
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
	({ className, label, children, ...props }, ref) => (
		<button
			ref={ref}
			aria-label={label}
			className={cn(
				'inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring',
				className,
			)}
			{...props}
		>
			{children}
		</button>
	),
)

IconButton.displayName = 'IconButton'
