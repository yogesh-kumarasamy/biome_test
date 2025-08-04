import type React from "react"
import type { NavigationItem } from "@/types"
import NavItem from "./NavItem"

interface MobileMenuProps {
	items: NavigationItem[]
	currentPath: string
	onClose: () => void
}

const MobileMenu: React.FC<MobileMenuProps> = ({
	items,
	currentPath,
	onClose,
}) => {
	return (
		<div className="md:hidden py-4 border-t border-gray-200">
			<nav className="flex flex-col space-y-4">
				{items.map((item) => (
					<NavItem
						key={item.id}
						href={item.href}
						label={item.label}
						isActive={currentPath === item.href}
						onClick={onClose}
						className="block px-2 py-1"
					/>
				))}
			</nav>
		</div>
	)
}

export default MobileMenu
