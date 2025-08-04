import { Code2 } from "lucide-react"
import type React from "react"
import { Link } from "react-router-dom"

const Logo: React.FC = () => {
	return (
		<Link
			to="/"
			className="flex items-center gap-2 font-bold text-xl text-gray-900 hover:text-primary-600 transition-colors"
		>
			<Code2 className="w-8 h-8 text-primary-600" />
			<span>Portfolio</span>
		</Link>
	)
}

export default Logo
