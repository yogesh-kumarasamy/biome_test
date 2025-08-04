import { clsx } from "clsx"
import { X } from "lucide-react"
import type React from "react"
import { useEffect } from "react"
import type { ModalSize } from "@/types"

interface ModalProps {
	isOpen: boolean
	onClose: () => void
	children: React.ReactNode
	title?: string
	size?: ModalSize
	showCloseButton?: boolean
	closeOnOverlayClick?: boolean
	className?: string
}

const Modal: React.FC<ModalProps> = ({
	isOpen,
	onClose,
	children,
	title,
	size = "md",
	showCloseButton = true,
	closeOnOverlayClick = true,
	className,
}) => {
	const sizeClasses = {
		sm: "max-w-md",
		md: "max-w-lg",
		lg: "max-w-2xl",
		xl: "max-w-4xl",
	}

	useEffect(() => {
		const handleEscape = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				onClose()
			}
		}

		if (isOpen) {
			document.addEventListener("keydown", handleEscape)
			document.body.style.overflow = "hidden"
		}

		return () => {
			document.removeEventListener("keydown", handleEscape)
			document.body.style.overflow = "unset"
		}
	}, [isOpen, onClose])

	if (!isOpen) return null

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center">
			{/* Overlay */}
			<button
				type="button"
				tabIndex={-1}
				aria-label="Close modal overlay"
				className="fixed inset-0 bg-black/50 backdrop-blur-sm"
				onClick={closeOnOverlayClick ? onClose : undefined}
				onKeyDown={
					closeOnOverlayClick
						? (e) => {
								if (e.key === "Enter" || e.key === " ") onClose()
							}
						: undefined
				}
				style={{ outline: "none", border: "none", padding: 0, margin: 0 }}
			/>

			{/* Modal */}
			<div
				className={clsx(
					"relative bg-white rounded-lg shadow-xl m-4 w-full",
					sizeClasses[size],
					className,
				)}
			>
				{/* Header */}
				{(title || showCloseButton) && (
					<div className="flex items-center justify-between p-6 border-b border-gray-200">
						{title && (
							<h3 className="text-lg font-semibold text-gray-900">{title}</h3>
						)}
						{showCloseButton && (
							<button
								type="button"
								onClick={onClose}
								className="text-gray-400 hover:text-gray-600 transition-colors"
								aria-label="Close modal"
							>
								<X className="w-6 h-6" />
							</button>
						)}
					</div>
				)}

				{/* Content */}
				<div className="p-6">{children}</div>
			</div>
		</div>
	)
}

export default Modal
