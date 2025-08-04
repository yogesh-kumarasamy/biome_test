import type React from "react"
import Section from "../components/layout/Section"
import { Card, CardContent } from "../components/ui/Card"
import { Progress } from "../components/ui/Progress"
import { Typography } from "../components/ui/Typography"
import { education, experiences, skills, user } from "../data/mockData"

const About: React.FC = () => {
	return (
		<div>
			{/* Hero Section */}
			<Section className="bg-gradient-to-br from-gray-50 to-gray-100">
				<div className="text-center">
					<img
						src={user.avatar}
						alt={user.name}
						className="w-32 h-32 rounded-full mx-auto mb-6 shadow-lg"
					/>
					<Typography variant="h1" className="mb-4">
						About {user.name}
					</Typography>
					<Typography variant="lead" className="max-w-2xl mx-auto">
						{user.bio}
					</Typography>
				</div>
			</Section>

			{/* Experience Section */}
			<Section>
				<Typography variant="h2" className="text-center mb-12">
					Professional Experience
				</Typography>
				<div className="space-y-8">
					{experiences.map((exp) => (
						<Card key={exp.id} className="p-8">
							<CardContent>
								<div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
									<div>
										<Typography variant="h4" className="mb-1">
											{exp.title}
										</Typography>
										<Typography variant="h6" className="text-primary-600 mb-2">
											{exp.company}
										</Typography>
									</div>
									<Typography variant="small" className="text-gray-500">
										{exp.period}
									</Typography>
								</div>
								<ul className="space-y-2 mb-4">
									{exp.description.map((desc) => (
										<li key={desc} className="text-gray-600 flex items-start">
											<span className="text-primary-600 mr-2">•</span>
											{desc}
										</li>
									))}
								</ul>
								<div className="flex flex-wrap gap-2">
									{exp.technologies.map((tech) => (
										<span
											key={tech}
											className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
										>
											{tech}
										</span>
									))}
								</div>
							</CardContent>
						</Card>
					))}
				</div>
			</Section>

			{/* Education Section */}
			<Section className="bg-gray-50">
				<Typography variant="h2" className="text-center mb-12">
					Education
				</Typography>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
					{education.map((edu) => (
						<Card key={edu.id} className="p-6">
							<CardContent>
								<Typography variant="h5" className="mb-2">
									{edu.degree}
								</Typography>
								<Typography variant="h6" className="text-primary-600 mb-2">
									{edu.school}
								</Typography>
								<Typography variant="small" className="text-gray-500 mb-3">
									{edu.period}
								</Typography>
								{edu.description && (
									<Typography variant="small" className="text-gray-600">
										{edu.description}
									</Typography>
								)}
							</CardContent>
						</Card>
					))}
				</div>
			</Section>

			{/* Skills Section */}
			<Section>
				<Typography variant="h2" className="text-center mb-12">
					Technical Skills
				</Typography>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
					{skills.map((skill) => (
						<Card key={skill.id} className="p-4">
							<CardContent>
								<div className="flex justify-between items-center mb-2">
									<Typography variant="h6" className="text-sm">
										{skill.name}
									</Typography>
									<Typography variant="small" className="text-gray-500">
										{skill.level}%
									</Typography>
								</div>
								<Progress value={skill.level} size="sm" />
							</CardContent>
						</Card>
					))}
				</div>
			</Section>
		</div>
	)
}

export default About
