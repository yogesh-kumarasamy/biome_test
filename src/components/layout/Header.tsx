import { Menu, X } from "lucide-react"
import type React from "react"
import { useState } from "react"
import { useLocation } from "react-router-dom"
import type { NavigationItem } from "@/types"
import Logo from "../common/Logo"
import MobileMenu from "../navigation/MobileMenu"
import Navigation from "../navigation/Navigation"
import Container from "./Container"

const navigationItems: NavigationItem[] = [
	{ id: "1", label: "Home", href: "/" },
	{ id: "2", label: "About", href: "/about" },
	{ id: "3", label: "Portfolio", href: "/portfolio" },
	{ id: "4", label: "Blog", href: "/blog" },
	{ id: "5", label: "Contact", href: "/contact" },
]

const Header: React.FC = () => {
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
	const location = useLocation()

	const toggleMobileMenu = () => {
		setIsMobileMenuOpen(!isMobileMenuOpen)
	}

	return (
		<header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
			<Container>
				<div className="flex items-center justify-between h-16">
					<Logo />

					{/* Desktop Navigation */}
					<div className="hidden md:block">
						<Navigation
							items={navigationItems}
							currentPath={location.pathname}
						/>
					</div>

					{/* Mobile Menu Button */}
					<button
						type="button"
						onClick={toggleMobileMenu}
						className="md:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
						aria-label="Toggle mobile menu"
					>
						{isMobileMenuOpen ? (
							<X className="w-6 h-6" />
						) : (
							<Menu className="w-6 h-6" />
						)}
					</button>
				</div>

				{/* Mobile Menu */}
				{isMobileMenuOpen && (
					<MobileMenu
						items={navigationItems}
						currentPath={location.pathname}
						onClose={() => setIsMobileMenuOpen(false)}
					/>
				)}
			</Container>
		</header>
	)
}

export default Header
