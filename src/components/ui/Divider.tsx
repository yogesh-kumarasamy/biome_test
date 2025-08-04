import { clsx } from "clsx"
import type React from "react"

interface DividerProps {
	orientation?: "horizontal" | "vertical"
	variant?: "solid" | "dashed" | "dotted"
	thickness?: "thin" | "medium" | "thick"
	className?: string
	children?: React.ReactNode
}

const Divider: React.FC<DividerProps> = ({
	orientation = "horizontal",
	variant = "solid",
	thickness = "thin",
	className,
	children,
}) => {
	const orientationClasses = {
		horizontal: "w-full h-px",
		vertical: "h-full w-px",
	}

	const variantClasses = {
		solid: "border-solid",
		dashed: "border-dashed",
		dotted: "border-dotted",
	}

	const thicknessClasses = {
		thin: orientation === "horizontal" ? "border-t" : "border-l",
		medium: orientation === "horizontal" ? "border-t-2" : "border-l-2",
		thick: orientation === "horizontal" ? "border-t-4" : "border-l-4",
	}

	if (children) {
		return (
			<div className={clsx("relative flex items-center", className)}>
				<div
					className={clsx(
						"flex-1 border-gray-300",
						thicknessClasses[thickness],
						variantClasses[variant],
					)}
				/>
				<div className="px-4 text-sm text-gray-500 bg-white">{children}</div>
				<div
					className={clsx(
						"flex-1 border-gray-300",
						thicknessClasses[thickness],
						variantClasses[variant],
					)}
				/>
			</div>
		)
	}

	return (
		<div
			className={clsx(
				"border-gray-300",
				orientationClasses[orientation],
				thicknessClasses[thickness],
				variantClasses[variant],
				className,
			)}
		/>
	)
}

export default Divider
