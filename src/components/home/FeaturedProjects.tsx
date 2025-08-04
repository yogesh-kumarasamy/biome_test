import { ArrowRight } from "lucide-react"
import type React from "react"
import { Link } from "react-router-dom"
import { projects } from "@/data/mockData"
import ProjectGrid from "../portfolio/ProjectGrid"
import { Button } from "../ui/Button"
import { Typography } from "../ui/Typography"

const FeaturedProjects: React.FC = () => {
	const featuredProjects = projects.filter((project) => project.featured)

	return (
		<div>
			<div className="text-center mb-12">
				<Typography variant="h2" className="mb-4">
					Featured Projects
				</Typography>
				<Typography variant="lead" className="max-w-2xl mx-auto">
					Here are some of my recent projects that showcase my skills and
					experience.
				</Typography>
			</div>

			<ProjectGrid projects={featuredProjects} />

			<div className="text-center mt-12">
				<Link to="/portfolio">
					<Button variant="outline" size="lg">
						View All Projects
						<ArrowRight className="w-5 h-5 ml-2" />
					</Button>
				</Link>
			</div>
		</div>
	)
}

export default FeaturedProjects
