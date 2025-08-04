import { ExternalLink, Github, Linkedin, Mail, Twitter } from "lucide-react"
import type React from "react"
import type { SocialLink } from "@/types"

interface SocialLinksProps {
	links: SocialLink[]
	variant?: "default" | "light" | "dark"
	size?: "sm" | "md" | "lg"
}

const iconMap = {
	Github,
	Linkedin,
	Twitter,
	Mail,
	ExternalLink,
}

const SocialLinks: React.FC<SocialLinksProps> = ({
	links,
	variant = "default",
	size = "md",
}) => {
	const variantClasses = {
		default: "text-gray-600 hover:text-primary-600",
		light: "text-gray-300 hover:text-white",
		dark: "text-gray-800 hover:text-primary-600",
	}

	const sizeClasses = {
		sm: "w-4 h-4",
		md: "w-5 h-5",
		lg: "w-6 h-6",
	}

	return (
		<div className="flex gap-4">
			{links.map((link) => {
				const IconComponent =
					iconMap[link.icon as keyof typeof iconMap] || ExternalLink

				return (
					<a
						key={link.id}
						href={link.url}
						target="_blank"
						rel="noopener noreferrer"
						className={`transition-colors ${variantClasses[variant]}`}
						aria-label={link.name}
					>
						<IconComponent className={sizeClasses[size]} />
					</a>
				)
			})}
		</div>
	)
}

export default SocialLinks
