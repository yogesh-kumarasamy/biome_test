import type React from "react"

interface CopyrightProps {
	year: number
	name?: string
}

const Copyright: React.FC<CopyrightProps> = ({
	year,
	name = "John Developer",
}) => {
	return (
		<div className="flex flex-col md:flex-row justify-between items-center gap-4">
			<p className="text-gray-400 text-sm">
				© {year} {name}. All rights reserved.
			</p>
			<div className="flex gap-6 text-sm text-gray-400">
				<a
					href="https://google.co.in"
					className="hover:text-white transition-colors"
				>
					Privacy Policy
				</a>
				<a
					href="https://google.co.in"
					className="hover:text-white transition-colors"
				>
					Terms of Service
				</a>
			</div>
		</div>
	)
}

export default Copyright
