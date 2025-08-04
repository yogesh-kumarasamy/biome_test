import { Search, X } from "lucide-react"
import type React from "react"
import { Button } from "../ui/Button"
import { Input } from "../ui/Input"

interface SearchBarProps {
	value: string
	onChange: (value: string) => void
	onClear?: () => void
	placeholder?: string
	className?: string
}

const SearchBar: React.FC<SearchBarProps> = ({
	value,
	onChange,
	onClear,
	placeholder = "Search...",
	className,
}) => {
	const handleClear = () => {
		onChange("")
		onClear?.()
	}

	return (
		<div className={`relative ${className}`}>
			<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
				<Search className="w-5 h-5 text-gray-400" />
			</div>
			<Input
				value={value}
				onChange={(e) => onChange(e.target.value)}
				placeholder={placeholder}
				className="pl-10 pr-10"
			/>
			{value && (
				<div className="absolute inset-y-0 right-0 pr-3 flex items-center">
					<Button
						variant="ghost"
						size="sm"
						onClick={handleClear}
						className="p-1 h-auto"
					>
						<X className="w-4 h-4" />
					</Button>
				</div>
			)}
		</div>
	)
}

export default SearchBar
