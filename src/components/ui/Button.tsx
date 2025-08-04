import { clsx } from "clsx"
import type React from "react"
import type { ButtonSize, ButtonVariant } from "@/types"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: ButtonVariant
	size?: ButtonSize
	isLoading?: boolean
	children: React.ReactNode
}

export const Button: React.FC<ButtonProps> = ({
	variant = "primary",
	size = "md",
	isLoading = false,
	className,
	children,
	disabled,
	...props
}) => {
	const baseClasses = "btn"
	const variantClasses = {
		primary: "btn-primary",
		secondary: "btn-secondary",
		outline: "btn-outline",
		ghost: "btn-ghost",
		destructive: "bg-red-600 text-white hover:bg-red-700",
	}
	const sizeClasses = {
		sm: "btn-sm",
		md: "btn-md",
		lg: "btn-lg",
	}

	return (
		<button
			className={clsx(
				baseClasses,
				variantClasses[variant],
				sizeClasses[size],
				isLoading && "opacity-50 cursor-not-allowed",
				className,
			)}
			disabled={disabled || isLoading}
			{...props}
		>
			{isLoading ? (
				<div className="flex items-center gap-2">
					<div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
					Loading...
				</div>
			) : (
				children
			)}
		</button>
	)
}
