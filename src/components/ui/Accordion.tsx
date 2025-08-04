import { clsx } from "clsx"
import { ChevronDown, ChevronUp } from "lucide-react"
import React, { useState } from "react"

interface AccordionItemProps {
	title: string
	children: React.ReactNode
	isOpen?: boolean
	onToggle?: () => void
	className?: string
}

export const AccordionItem: React.FC<AccordionItemProps> = ({
	title,
	children,
	isOpen = false,
	onToggle,
	className,
}) => {
	return (
		<div className={clsx("border border-gray-200 rounded-lg", className)}>
			<button
				type="button"
				onClick={onToggle}
				className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
			>
				<span className="font-medium text-gray-900">{title}</span>
				{isOpen ? (
					<ChevronUp className="w-5 h-5 text-gray-500" />
				) : (
					<ChevronDown className="w-5 h-5 text-gray-500" />
				)}
			</button>

			{isOpen && (
				<div className="px-6 pb-4 border-t border-gray-200">
					<div className="pt-4">{children}</div>
				</div>
			)}
		</div>
	)
}

interface AccordionProps {
	children: React.ReactNode
	allowMultiple?: boolean
	className?: string
}

const Accordion: React.FC<AccordionProps> = ({
	children,
	allowMultiple = false,
	className,
}) => {
	const [openItems, setOpenItems] = useState<Set<number>>(new Set())

	const handleToggle = (index: number) => {
		setOpenItems((prev) => {
			const newSet = new Set(prev)
			if (newSet.has(index)) {
				newSet.delete(index)
			} else {
				if (!allowMultiple) {
					newSet.clear()
				}
				newSet.add(index)
			}
			return newSet
		})
	}

	return (
		<div className={clsx("space-y-2", className)}>
			{React.Children.map(children, (child, index) => {
				if (React.isValidElement(child) && child.type === AccordionItem) {
					return React.cloneElement(
						child as React.ReactElement<AccordionItemProps>,
						{
							isOpen: openItems.has(index),
							onToggle: () => handleToggle(index),
						},
					)
				}
				return child
			})}
		</div>
	)
}

export default Accordion
