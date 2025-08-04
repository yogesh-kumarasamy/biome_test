import type React from "react"
import type { Skill } from "@/types"
import SkillCategory from "./SkillCategory"

interface SkillGridProps {
	skills: Skill[]
}

const SkillGrid: React.FC<SkillGridProps> = ({ skills }) => {
	const groupedSkills = skills.reduce(
		(acc, skill) => {
			if (!acc[skill.category]) {
				acc[skill.category] = []
			}
			acc[skill.category].push(skill)
			return acc
		},
		{} as Record<string, Skill[]>,
	)

	const categoryTitles = {
		frontend: "Frontend",
		backend: "Backend",
		database: "Database",
		tools: "Tools & DevOps",
		other: "Other",
	}

	return (
		<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
			{Object.entries(groupedSkills).map(([category, categorySkills]) => (
				<SkillCategory
					key={category}
					title={
						categoryTitles[category as keyof typeof categoryTitles] || category
					}
					skills={categorySkills}
				/>
			))}
		</div>
	)
}

export default SkillGrid
