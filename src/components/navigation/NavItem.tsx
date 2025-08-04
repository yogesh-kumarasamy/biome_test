import { clsx } from "clsx"
import type React from "react"
import { Link } from "react-router-dom"

interface NavItemProps {
	href: string
	label: string
	isActive?: boolean
	className?: string
	onClick?: () => void
}

const NavItem: React.FC<NavItemProps> = ({
	href,
	label,
	isActive = false,
	className,
	onClick,
}) => {
	return (
		<Link
			to={href}
			onClick={onClick}
			className={clsx(
				"text-sm font-medium transition-colors hover:text-primary-600",
				isActive
					? "text-primary-600 border-b-2 border-primary-600 pb-1"
					: "text-gray-700",
				className,
			)}
		>
			{label}
		</Link>
	)
}

export default NavItem
