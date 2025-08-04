import { clsx } from "clsx"
import type React from "react"

interface FormFieldProps {
	children: React.ReactNode
	className?: string
}

export const FormField: React.FC<FormFieldProps> = ({
	children,
	className,
}) => {
	return <div className={clsx("space-y-2", className)}>{children}</div>
}

interface FormGroupProps {
	children: React.ReactNode
	title?: string
	description?: string
	className?: string
}

export const FormGroup: React.FC<FormGroupProps> = ({
	children,
	title,
	description,
	className,
}) => {
	return (
		<div className={clsx("space-y-6", className)}>
			{(title || description) && (
				<div>
					{title && (
						<h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
					)}
					{description && (
						<p className="text-sm text-gray-600">{description}</p>
					)}
				</div>
			)}
			<div className="space-y-4">{children}</div>
		</div>
	)
}
