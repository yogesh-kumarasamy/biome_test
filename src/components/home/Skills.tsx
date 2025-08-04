import type React from "react"
import { skills } from "@/data/mockData"
import SkillGrid from "../skills/SkillGrid"
import { Typography } from "../ui/Typography"

const Skills: React.FC = () => {
	return (
		<div>
			<div className="text-center mb-12">
				<Typography variant="h2" className="mb-4">
					Skills & Technologies
				</Typography>
				<Typography variant="lead" className="max-w-2xl mx-auto">
					Here are the technologies and tools I work with to bring ideas to
					life.
				</Typography>
			</div>

			<SkillGrid skills={skills} />
		</div>
	)
}

export default Skills
