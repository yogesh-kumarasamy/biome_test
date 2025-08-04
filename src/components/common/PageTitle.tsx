import { clsx } from "clsx"
import type React from "react"

interface PageTitleProps {
	title: string
	subtitle?: string
	className?: string
	children?: React.ReactNode
}

const PageTitle: React.FC<PageTitleProps> = ({
	title,
	subtitle,
	className,
	children,
}) => {
	return (
		<div className={clsx("mb-8", className)}>
			<h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
				{title}
			</h1>
			{subtitle && <p className="text-lg text-gray-600 mb-4">{subtitle}</p>}
			{children}
		</div>
	)
}

export default PageTitle
