import type React from "react"
import { useState } from "react"
import Section from "../components/layout/Section"
import ProjectFilter from "../components/portfolio/ProjectFilter"
import ProjectGrid from "../components/portfolio/ProjectGrid"
import { Typography } from "../components/ui/Typography"
import { projects } from "../data/mockData"
import type { Project } from "../types"

const Portfolio: React.FC = () => {
	const [filteredProjects, setFilteredProjects] = useState<Project[]>(projects)
	const [activeFilter, setActiveFilter] = useState<string>("all")

	const categories = [
		{ id: "all", label: "All Projects" },
		{ id: "web", label: "Web Development" },
		{ id: "mobile", label: "Mobile Apps" },
		{ id: "desktop", label: "Desktop Apps" },
	]

	const handleFilterChange = (categoryId: string) => {
		setActiveFilter(categoryId)
		if (categoryId === "all") {
			setFilteredProjects(projects)
		} else {
			setFilteredProjects(
				projects.filter((project) => project.category === categoryId),
			)
		}
	}

	return (
		<div>
			{/* Hero Section */}
			<Section className="bg-gradient-to-br from-gray-50 to-gray-100">
				<div className="text-center">
					<Typography variant="h1" className="mb-4">
						My Portfolio
					</Typography>
					<Typography variant="lead" className="max-w-2xl mx-auto">
						A showcase of my work, featuring web applications, mobile apps, and
						other projects I've built using modern technologies.
					</Typography>
				</div>
			</Section>

			{/* Projects Section */}
			<Section>
				<div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
					<Typography variant="h2">
						Projects ({filteredProjects.length})
					</Typography>

					<ProjectFilter
						categories={categories}
						activeFilter={activeFilter}
						onFilterChange={handleFilterChange}
					/>
				</div>

				<ProjectGrid projects={filteredProjects} />

				{filteredProjects.length === 0 && (
					<div className="text-center py-12">
						<Typography variant="h5" className="text-gray-500 mb-4">
							No projects found
						</Typography>
						<Typography variant="p" className="text-gray-400">
							Try adjusting your filter to see more projects.
						</Typography>
					</div>
				)}
			</Section>
		</div>
	)
}

export default Portfolio
