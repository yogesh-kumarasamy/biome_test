import { clsx } from "clsx"
import { ChevronRight, Home } from "lucide-react"
import React from "react"
import { Link } from "react-router-dom"

interface BreadcrumbItem {
	label: string
	href?: string
}

interface BreadcrumbProps {
	items: BreadcrumbItem[]
	separator?: React.ReactNode
	className?: string
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({
	items,
	separator = <ChevronRight className="w-4 h-4" />,
	className,
}) => {
	return (
		<nav
			aria-label="Breadcrumb"
			className={clsx("flex items-center space-x-2 text-sm", className)}
		>
			<Link
				to="/"
				className="text-gray-500 hover:text-gray-700 transition-colors"
				aria-label="Home"
			>
				<Home className="w-4 h-4" />
			</Link>

			{items.map((item, index) => (
				<React.Fragment key={item.href ?? item.label}>
					<span className="text-gray-400">{separator}</span>
					{item.href && index < items.length - 1 ? (
						<Link
							to={item.href}
							className="text-gray-500 hover:text-gray-700 transition-colors"
						>
							{item.label}
						</Link>
					) : (
						<span className="text-gray-900 font-medium">{item.label}</span>
					)}
				</React.Fragment>
			))}
		</nav>
	)
}

export default Breadcrumb
