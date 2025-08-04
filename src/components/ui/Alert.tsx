import { clsx } from "clsx"
import { AlertCircle, CheckCircle, Info, X, XCircle } from "lucide-react"
import type React from "react"
import type { AlertType } from "@/types"

interface AlertProps {
	type: AlertType
	title?: string
	message: string
	dismissible?: boolean
	onDismiss?: () => void
	className?: string
}

const Alert: React.FC<AlertProps> = ({
	type,
	title,
	message,
	dismissible = false,
	onDismiss,
	className,
}) => {
	const typeConfig = {
		info: {
			icon: Info,
			bgColor: "bg-blue-50",
			textColor: "text-blue-800",
			iconColor: "text-blue-600",
			borderColor: "border-blue-200",
		},
		success: {
			icon: CheckCircle,
			bgColor: "bg-green-50",
			textColor: "text-green-800",
			iconColor: "text-green-600",
			borderColor: "border-green-200",
		},
		warning: {
			icon: AlertCircle,
			bgColor: "bg-yellow-50",
			textColor: "text-yellow-800",
			iconColor: "text-yellow-600",
			borderColor: "border-yellow-200",
		},
		error: {
			icon: XCircle,
			bgColor: "bg-red-50",
			textColor: "text-red-800",
			iconColor: "text-red-600",
			borderColor: "border-red-200",
		},
	}

	const config = typeConfig[type]
	const IconComponent = config.icon

	return (
		<div
			className={clsx(
				"rounded-lg border p-4",
				config.bgColor,
				config.borderColor,
				className,
			)}
			role="alert"
		>
			<div className="flex items-start">
				<IconComponent
					className={clsx("w-5 h-5 mr-3 mt-0.5", config.iconColor)}
				/>

				<div className="flex-1">
					{title && (
						<h4 className={clsx("font-medium mb-1", config.textColor)}>
							{title}
						</h4>
					)}
					<p className={clsx("text-sm", config.textColor)}>{message}</p>
				</div>

				{dismissible && onDismiss && (
					<button
						type="button"
						onClick={onDismiss}
						className={clsx(
							"ml-3 rounded-md p-1.5 hover:bg-black/10 transition-colors",
							config.textColor,
						)}
						aria-label="Dismiss alert"
					>
						<X className="w-4 h-4" />
					</button>
				)}
			</div>
		</div>
	)
}

export default Alert
