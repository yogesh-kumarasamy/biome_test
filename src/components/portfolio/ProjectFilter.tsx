import type React from "react"
import { Button } from "../ui/Button"

interface Category {
	id: string
	label: string
}

interface ProjectFilterProps {
	categories: Category[]
	activeFilter: string
	onFilterChange: (categoryId: string) => void
}

const ProjectFilter: React.FC<ProjectFilterProps> = ({
	categories,
	activeFilter,
	onFilterChange,
}) => {
	return (
		<div className="flex flex-wrap gap-2">
			{categories.map((category) => (
				<Button
					key={category.id}
					variant={activeFilter === category.id ? "primary" : "outline"}
					size="sm"
					onClick={() => onFilterChange(category.id)}
				>
					{category.label}
				</Button>
			))}
		</div>
	)
}

export default ProjectFilter
