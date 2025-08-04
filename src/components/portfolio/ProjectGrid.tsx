import type React from "react"
import type { Project } from "@/types"
import ProjectCard from "./ProjectCard"

interface ProjectGridProps {
	projects: Project[]
	columns?: 1 | 2 | 3
}

const ProjectGrid: React.FC<ProjectGridProps> = ({ projects, columns = 3 }) => {
	const gridClasses = {
		1: "grid-cols-1",
		2: "grid-cols-1 md:grid-cols-2",
		3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
	}

	return (
		<div className={`grid ${gridClasses[columns]} gap-8`}>
			{projects.map((project) => (
				<ProjectCard key={project.id} project={project} />
			))}
		</div>
	)
}

export default ProjectGrid
