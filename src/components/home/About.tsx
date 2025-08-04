import type React from "react"
import { education, experiences, user } from "@/data/mockData"
import { Card, CardContent } from "../ui/Card"
import { Typography } from "../ui/Typography"

const About: React.FC = () => {
	return (
		<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
			<div>
				<Typography variant="h2" className="mb-6">
					About Me
				</Typography>
				<Typography variant="p" className="mb-6 text-gray-600 leading-relaxed">
					{user.bio}
				</Typography>
				<Typography variant="p" className="text-gray-600 leading-relaxed">
					I specialize in creating modern, responsive web applications using the
					latest technologies. My passion lies in writing clean, maintainable
					code and creating exceptional user experiences.
				</Typography>
			</div>

			<div className="space-y-8">
				{/* Experience */}
				<div>
					<Typography variant="h4" className="mb-4">
						Experience
					</Typography>
					<div className="space-y-4">
						{experiences.slice(0, 2).map((exp) => (
							<Card key={exp.id} className="p-4">
								<CardContent>
									<Typography variant="h6" className="mb-1">
										{exp.title}
									</Typography>
									<Typography variant="small" className="mb-2 text-primary-600">
										{exp.company} • {exp.period}
									</Typography>
									<Typography variant="small" className="text-gray-600">
										{exp.description[0]}
									</Typography>
								</CardContent>
							</Card>
						))}
					</div>
				</div>

				{/* Education */}
				<div>
					<Typography variant="h4" className="mb-4">
						Education
					</Typography>
					<div className="space-y-4">
						{education.map((edu) => (
							<Card key={edu.id} className="p-4">
								<CardContent>
									<Typography variant="h6" className="mb-1">
										{edu.degree}
									</Typography>
									<Typography variant="small" className="text-primary-600">
										{edu.school} • {edu.period}
									</Typography>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</div>
		</div>
	)
}

export default About
