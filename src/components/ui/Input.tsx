import { clsx } from "clsx"
import type React from "react"
import type { InputVariant } from "@/types"

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
	variant?: InputVariant
	label?: string
	error?: string
	helperText?: string
}

export const Input: React.FC<InputProps> = ({
	variant = "default",
	label,
	error,
	helperText,
	className,
	id,
	...props
}) => {
	const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`

	const variantClasses = {
		default: "border-gray-300 focus:border-primary-500 focus:ring-primary-500",
		error: "border-red-500 focus:border-red-500 focus:ring-red-500",
		success: "border-green-500 focus:border-green-500 focus:ring-green-500",
	}

	return (
		<div className="w-full">
			{label && (
				<label
					htmlFor={inputId}
					className="block text-sm font-medium text-gray-700 mb-1"
				>
					{label}
				</label>
			)}
			<input
				id={inputId}
				className={clsx(
					"input",
					variantClasses[variant],
					error && variantClasses.error,
					className,
				)}
				{...props}
			/>
			{error && <p className="mt-1 text-sm text-red-600">{error}</p>}
			{helperText && !error && (
				<p className="mt-1 text-sm text-gray-500">{helperText}</p>
			)}
		</div>
	)
}
