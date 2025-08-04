import { clsx } from "clsx"
import { ChevronDown } from "lucide-react"
import type React from "react"
import { useState } from "react"

interface DropdownItem {
	id: string
	label: string
	value: string
	disabled?: boolean
}

interface DropdownProps {
	items: DropdownItem[]
	value?: string
	placeholder?: string
	label?: string
	onChange?: (value: string) => void
	disabled?: boolean
	className?: string
}

const Dropdown: React.FC<DropdownProps> = ({
	items,
	value,
	placeholder = "Select an option",
	label,
	onChange,
	disabled = false,
	className,
}) => {
	const [isOpen, setIsOpen] = useState(false)
	const selectedItem = items.find((item) => item.value === value)

	const handleSelect = (item: DropdownItem) => {
		if (!item.disabled) {
			onChange?.(item.value)
			setIsOpen(false)
		}
	}

	return (
		<div className={clsx("relative", className)}>
			{label && (
				<label
					htmlFor="label"
					className="block text-sm font-medium text-gray-700 mb-1"
				>
					{label}
				</label>
			)}

			<div className="relative">
				<button
					type="button"
					onClick={() => !disabled && setIsOpen(!isOpen)}
					disabled={disabled}
					className={clsx(
						"relative w-full bg-white border border-gray-300 rounded-md shadow-sm pl-3 pr-10 py-2 text-left cursor-default focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500",
						disabled && "bg-gray-50 text-gray-500 cursor-not-allowed",
					)}
				>
					<span className="block truncate">
						{selectedItem?.label || placeholder}
					</span>
					<span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
						<ChevronDown
							className={clsx(
								"w-5 h-5 text-gray-400 transition-transform",
								isOpen && "transform rotate-180",
							)}
						/>
					</span>
				</button>

				{isOpen && !disabled && (
					<div className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none">
						{items.map((item) => (
							<button
								type="button"
								key={item.id}
								onClick={() => handleSelect(item)}
								disabled={item.disabled}
								className={clsx(
									"w-full text-left px-4 py-2 text-sm transition-colors",
									item.disabled
										? "text-gray-400 cursor-not-allowed"
										: "text-gray-900 hover:bg-gray-100 cursor-pointer",
									value === item.value && "bg-primary-50 text-primary-600",
								)}
							>
								{item.label}
							</button>
						))}
					</div>
				)}
			</div>
		</div>
	)
}

export default Dropdown
