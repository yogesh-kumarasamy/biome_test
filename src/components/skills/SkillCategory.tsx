import type React from "react"
import type { Skill } from "@/types"
import { Card, CardContent, CardHeader } from "../ui/Card"
import { Typography } from "../ui/Typography"
import SkillCard from "./SkillCard"

interface SkillCategoryProps {
	title: string
	skills: Skill[]
}

const SkillCategory: React.FC<SkillCategoryProps> = ({ title, skills }) => {
	return (
		<Card className="h-full">
			<CardHeader>
				<Typography variant="h5" className="text-center">
					{title}
				</Typography>
			</CardHeader>
			<CardContent>
				<div className="space-y-3">
					{skills.map((skill) => (
						<SkillCard key={skill.id} skill={skill} />
					))}
				</div>
			</CardContent>
		</Card>
	)
}

export default SkillCategory
