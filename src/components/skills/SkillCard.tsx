import type React from "react"
import type { Skill } from "@/types"
import { Progress } from "../ui/Progress"
import { Typography } from "../ui/Typography"

interface SkillCardProps {
	skill: Skill
}

const SkillCard: React.FC<SkillCardProps> = ({ skill }) => {
	return (
		<div className="space-y-2">
			<div className="flex justify-between items-center">
				<Typography variant="small" className="font-medium">
					{skill.name}
				</Typography>
				<Typography variant="small" className="text-gray-500">
					{skill.level}%
				</Typography>
			</div>
			<Progress value={skill.level} size="sm" color="primary" />
		</div>
	)
}

export default SkillCard
