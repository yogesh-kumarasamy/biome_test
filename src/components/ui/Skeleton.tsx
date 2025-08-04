import { clsx } from "clsx"
import type React from "react"

interface SkeletonProps {
	className?: string
	variant?: "text" | "rectangular" | "circular"
	width?: string | number
	height?: string | number
	animation?: "pulse" | "wave" | "none"
}

const Skeleton: React.FC<SkeletonProps> = ({
	className,
	variant = "text",
	width,
	height,
	animation = "pulse",
}) => {
	const variantClasses = {
		text: "h-4 rounded",
		rectangular: "rounded",
		circular: "rounded-full",
	}

	const animationClasses = {
		pulse: "animate-pulse",
		wave: "animate-bounce",
		none: "",
	}

	const style = {
		width: typeof width === "number" ? `${width}px` : width,
		height: typeof height === "number" ? `${height}px` : height,
	}

	return (
		<div
			className={clsx(
				"bg-gray-200",
				variantClasses[variant],
				animationClasses[animation],
				className,
			)}
			style={style}
		/>
	)
}

export default Skeleton
