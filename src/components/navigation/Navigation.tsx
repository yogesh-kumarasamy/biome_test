import type React from "react"
import type { NavigationItem } from "@/types"
import NavItem from "./NavItem"

interface NavigationProps {
	items: NavigationItem[]
	currentPath: string
}

const Navigation: React.FC<NavigationProps> = ({ items, currentPath }) => {
	return (
		<nav className="flex items-center space-x-8">
			{items.map((item) => (
				<NavItem
					key={item.id}
					href={item.href}
					label={item.label}
					isActive={currentPath === item.href}
				/>
			))}
		</nav>
	)
}

export default Navigation
