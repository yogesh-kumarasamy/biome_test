import type React from "react"

interface FooterSectionProps {
	title: string
	children: React.ReactNode
}

const FooterSection: React.FC<FooterSectionProps> = ({ title, children }) => {
	return (
		<div>
			<h3 className="font-semibold text-lg mb-4">{title}</h3>
			{children}
		</div>
	)
}

export default FooterSection
