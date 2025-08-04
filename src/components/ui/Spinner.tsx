import { clsx } from "clsx"
import type React from "react"

interface SpinnerProps {
	size?: "sm" | "md" | "lg"
	className?: string
}

export const Spinner: React.FC<SpinnerProps> = ({ size = "md", className }) => {
	const sizeClasses = {
		sm: "w-4 h-4",
		md: "w-6 h-6",
		lg: "w-8 h-8",
	}

	return (
		<div
			className={clsx(
				"border-2 border-current border-t-transparent rounded-full animate-spin",
				sizeClasses[size],
				className,
			)}
		/>
	)
}

interface LoadingSpinnerProps {
	text?: string
	size?: "sm" | "md" | "lg"
	className?: string
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
	text = "Loading...",
	size = "md",
	className,
}) => {
	return (
		<div className={clsx("flex items-center justify-center gap-2", className)}>
			<Spinner size={size} />
			{text && <span className="text-gray-600">{text}</span>}
		</div>
	)
}
