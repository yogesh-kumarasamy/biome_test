import { ExternalLink, Github } from "lucide-react"
import type React from "react"
import type { Project } from "@/types"
import { Badge } from "../ui/Badge"
import { Button } from "../ui/Button"
import { Card, CardContent, CardFooter } from "../ui/Card"
import { Typography } from "../ui/Typography"

interface ProjectCardProps {
	project: Project
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
	return (
		<Card hover className="h-full flex flex-col">
			<div className="relative overflow-hidden rounded-t-lg">
				<img
					src={project.image}
					alt={project.title}
					className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
				/>
				{project.featured && (
					<Badge variant="primary" className="absolute top-3 right-3">
						Featured
					</Badge>
				)}
			</div>

			<CardContent className="flex-1 p-6">
				<Typography variant="h5" className="mb-2">
					{project.title}
				</Typography>
				<Typography variant="small" className="text-gray-600 mb-4 line-clamp-3">
					{project.description}
				</Typography>

				<div className="flex flex-wrap gap-2 mb-4">
					{project.technologies.slice(0, 4).map((tech) => (
						<Badge key={tech} variant="secondary" size="sm">
							{tech}
						</Badge>
					))}
					{project.technologies.length > 4 && (
						<Badge variant="secondary" size="sm">
							+{project.technologies.length - 4}
						</Badge>
					)}
				</div>
			</CardContent>

			<CardFooter className="p-6">
				<div className="flex gap-2 w-full">
					{project.liveUrl && (
						<Button variant="primary" size="sm" className="flex-1">
							<ExternalLink className="w-4 h-4 mr-2" />
							Live Demo
						</Button>
					)}
					{project.githubUrl && (
						<Button variant="outline" size="sm" className="flex-1">
							<Github className="w-4 h-4 mr-2" />
							Code
						</Button>
					)}
				</div>
			</CardFooter>
		</Card>
	)
}

export default ProjectCard
