import { clsx } from "clsx"
import type React from "react"

interface FlexProps {
	children: React.ReactNode
	direction?: "row" | "col" | "row-reverse" | "col-reverse"
	justify?: "start" | "center" | "end" | "between" | "around" | "evenly"
	align?: "start" | "center" | "end" | "stretch" | "baseline"
	wrap?: "nowrap" | "wrap" | "wrap-reverse"
	gap?: "sm" | "md" | "lg" | "xl"
	className?: string
}

const Flex: React.FC<FlexProps> = ({
	children,
	direction = "row",
	justify = "start",
	align = "start",
	wrap = "nowrap",
	gap,
	className,
}) => {
	const directionClasses = {
		row: "flex-row",
		col: "flex-col",
		"row-reverse": "flex-row-reverse",
		"col-reverse": "flex-col-reverse",
	}

	const justifyClasses = {
		start: "justify-start",
		center: "justify-center",
		end: "justify-end",
		between: "justify-between",
		around: "justify-around",
		evenly: "justify-evenly",
	}

	const alignClasses = {
		start: "items-start",
		center: "items-center",
		end: "items-end",
		stretch: "items-stretch",
		baseline: "items-baseline",
	}

	const wrapClasses = {
		nowrap: "flex-nowrap",
		wrap: "flex-wrap",
		"wrap-reverse": "flex-wrap-reverse",
	}

	const gapClasses = {
		sm: "gap-2",
		md: "gap-4",
		lg: "gap-6",
		xl: "gap-8",
	}

	return (
		<div
			className={clsx(
				"flex",
				directionClasses[direction],
				justifyClasses[justify],
				alignClasses[align],
				wrapClasses[wrap],
				gap && gapClasses[gap],
				className,
			)}
		>
			{children}
		</div>
	)
}

export default Flex
