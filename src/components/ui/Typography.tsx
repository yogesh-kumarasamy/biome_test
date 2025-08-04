import { clsx } from "clsx"
import type React from "react"

interface SeparatorProps {
	orientation?: "horizontal" | "vertical"
	className?: string
}

export const Separator: React.FC<SeparatorProps> = ({
	orientation = "horizontal",
	className,
}) => {
	return (
		<div
			className={clsx(
				"bg-gray-200",
				orientation === "horizontal" ? "h-px w-full" : "w-px h-full",
				className,
			)}
		/>
	)
}

interface TypographyProps {
	variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "small" | "lead"
	children: React.ReactNode
	className?: string
	as?: keyof JSX.IntrinsicElements
}

export const Typography: React.FC<TypographyProps> = ({
	variant = "p",
	children,
	className,
	as,
}) => {
	const elementMap = {
		h1: "h1",
		h2: "h2",
		h3: "h3",
		h4: "h4",
		h5: "h5",
		h6: "h6",
		p: "p",
		lead: "p",
		small: "small",
	} as const

	const Component = as || elementMap[variant]

	const variantClasses = {
		h1: "text-4xl lg:text-5xl font-bold tracking-tight",
		h2: "text-3xl lg:text-4xl font-semibold tracking-tight",
		h3: "text-2xl lg:text-3xl font-semibold tracking-tight",
		h4: "text-xl lg:text-2xl font-semibold tracking-tight",
		h5: "text-lg lg:text-xl font-semibold tracking-tight",
		h6: "text-base lg:text-lg font-semibold tracking-tight",
		p: "text-base leading-7",
		lead: "text-xl text-gray-600 leading-7",
		small: "text-sm text-gray-600",
	}

	return (
		<Component className={clsx(variantClasses[variant], className)}>
			{children}
		</Component>
	)
}
