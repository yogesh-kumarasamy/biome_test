import type React from "react"
import { Link } from "react-router-dom"

interface FooterLinkProps {
	href: string
	children: React.ReactNode
	external?: boolean
}

const FooterLink: React.FC<FooterLinkProps> = ({
	href,
	children,
	external = false,
}) => {
	const className = "text-gray-300 hover:text-white transition-colors text-sm"

	if (external) {
		return (
			<a
				href={href}
				target="_blank"
				rel="noopener noreferrer"
				className={className}
			>
				{children}
			</a>
		)
	}

	return (
		<Link to={href} className={className}>
			{children}
		</Link>
	)
}

export default FooterLink
