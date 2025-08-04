import { clsx } from "clsx"
import type React from "react"

interface CenterProps {
	children: React.ReactNode
	className?: string
	minHeight?: string
}

const Center: React.FC<CenterProps> = ({
	children,
	className,
	minHeight = "auto",
}) => {
	return (
		<div
			className={clsx("flex items-center justify-center", className)}
			style={{ minHeight }}
		>
			{children}
		</div>
	)
}

export default Center
