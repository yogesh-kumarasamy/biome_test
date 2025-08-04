import { clsx } from "clsx"
import type React from "react"

interface ProgressProps {
	value: number
	max?: number
	size?: "sm" | "md" | "lg"
	color?: "primary" | "success" | "warning" | "danger"
	showLabel?: boolean
	className?: string
}

export const Progress: React.FC<ProgressProps> = ({
	value,
	max = 100,
	size = "md",
	color = "primary",
	showLabel = false,
	className,
}) => {
	const percentage = Math.min((value / max) * 100, 100)

	const sizeClasses = {
		sm: "h-1",
		md: "h-2",
		lg: "h-3",
	}

	const colorClasses = {
		primary: "bg-primary-600",
		success: "bg-green-600",
		warning: "bg-yellow-600",
		danger: "bg-red-600",
	}

	return (
		<div className={clsx("w-full", className)}>
			{showLabel && (
				<div className="flex justify-between text-sm mb-1">
					<span className="text-gray-700">{Math.round(percentage)}%</span>
				</div>
			)}
			<div
				className={clsx(
					"bg-gray-200 rounded-full overflow-hidden",
					sizeClasses[size],
				)}
			>
				<div
					className={clsx(
						"h-full transition-all duration-300 ease-out",
						colorClasses[color],
					)}
					style={{ width: `${percentage}%` }}
				/>
			</div>
		</div>
	)
}
