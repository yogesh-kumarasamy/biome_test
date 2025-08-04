import { clsx } from "clsx"
import type React from "react"

interface CardProps {
	children: React.ReactNode
	className?: string
	hover?: boolean
	padding?: "sm" | "md" | "lg"
	onClick?: () => void
}

export const Card: React.FC<CardProps> = ({
	children,
	className,
	hover = false,
	padding = "md",
	onClick,
}) => {
	const paddingClasses = {
		sm: "p-4",
		md: "p-6",
		lg: "p-8",
	}

	return onClick ? (
		<button
			type="button"
			className={clsx(
				"card",
				paddingClasses[padding],
				"cursor-pointer",
				hover && "hover:shadow-lg transition-shadow duration-200",
				className,
			)}
			onClick={onClick}
			onKeyDown={(e) => {
				if (e.key === "Enter" || e.key === " ") {
					e.preventDefault()
					onClick()
				}
			}}
		>
			{children}
		</button>
	) : (
		<div
			className={clsx(
				"card",
				paddingClasses[padding],
				hover && "hover:shadow-lg transition-shadow duration-200",
				className,
			)}
		>
			{children}
		</div>
	)
}

interface CardHeaderProps {
	children: React.ReactNode
	className?: string
}

export const CardHeader: React.FC<CardHeaderProps> = ({
	children,
	className,
}) => <div className={clsx("mb-4", className)}>{children}</div>

interface CardContentProps {
	children: React.ReactNode
	className?: string
}

export const CardContent: React.FC<CardContentProps> = ({
	children,
	className,
}) => <div className={clsx(className)}>{children}</div>

interface CardFooterProps {
	children: React.ReactNode
	className?: string
}

export const CardFooter: React.FC<CardFooterProps> = ({
	children,
	className,
}) => (
	<div className={clsx("mt-4 pt-4 border-t border-gray-200", className)}>
		{children}
	</div>
)
