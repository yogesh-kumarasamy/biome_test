import { clsx } from "clsx"
import { AlertCircle, CheckCircle, Info, X, XCircle } from "lucide-react"
import type React from "react"
import { useEffect } from "react"
import type { ToastMessage } from "@/types"

interface ToastProps {
	message: ToastMessage
	onClose: () => void
}

const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
	const typeConfig = {
		success: {
			icon: CheckCircle,
			bgColor: "bg-green-50",
			textColor: "text-green-800",
			iconColor: "text-green-400",
			borderColor: "border-green-200",
		},
		error: {
			icon: XCircle,
			bgColor: "bg-red-50",
			textColor: "text-red-800",
			iconColor: "text-red-400",
			borderColor: "border-red-200",
		},
		warning: {
			icon: AlertCircle,
			bgColor: "bg-yellow-50",
			textColor: "text-yellow-800",
			iconColor: "text-yellow-400",
			borderColor: "border-yellow-200",
		},
		info: {
			icon: Info,
			bgColor: "bg-blue-50",
			textColor: "text-blue-800",
			iconColor: "text-blue-400",
			borderColor: "border-blue-200",
		},
	}

	const config = typeConfig[message.type]
	const IconComponent = config.icon

	useEffect(() => {
		if (message.duration) {
			const timer = setTimeout(() => {
				onClose()
			}, message.duration)

			return () => clearTimeout(timer)
		}
	}, [message.duration, onClose])

	return (
		<div
			className={clsx(
				"max-w-sm w-full shadow-lg rounded-lg pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden",
				config.bgColor,
				config.borderColor,
			)}
		>
			<div className="p-4">
				<div className="flex items-start">
					<div className="flex-shrink-0">
						<IconComponent className={clsx("w-6 h-6", config.iconColor)} />
					</div>
					<div className="ml-3 w-0 flex-1 pt-0.5">
						<p className={clsx("text-sm font-medium", config.textColor)}>
							{message.title}
						</p>
						<p className={clsx("mt-1 text-sm", config.textColor)}>
							{message.message}
						</p>
					</div>
					<div className="ml-4 flex-shrink-0 flex">
						<button
							type="button"
							onClick={onClose}
							className={clsx(
								"rounded-md inline-flex text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500",
								config.textColor,
							)}
						>
							<X className="w-5 h-5" />
						</button>
					</div>
				</div>
			</div>
		</div>
	)
}

interface ToastContainerProps {
	toasts: ToastMessage[]
	onRemove: (id: string) => void
}

export const ToastContainer: React.FC<ToastContainerProps> = ({
	toasts,
	onRemove,
}) => {
	return (
		<div className="fixed top-0 right-0 p-6 space-y-4 z-50">
			{toasts.map((toast) => (
				<Toast
					key={toast.id}
					message={toast}
					onClose={() => onRemove(toast.id)}
				/>
			))}
		</div>
	)
}

export default Toast
