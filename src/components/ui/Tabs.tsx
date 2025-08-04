import { clsx } from "clsx"
import React from "react"

interface TabItem {
	id: string
	label: string
	content: React.ReactNode
}

interface TabsProps {
	items: TabItem[]
	defaultTab?: string
	className?: string
	onChange?: (tabId: string) => void
}

const Tabs: React.FC<TabsProps> = ({
	items,
	defaultTab,
	className,
	onChange,
}) => {
	const [activeTab, setActiveTab] = React.useState(
		defaultTab || items[0]?.id || "",
	)

	const handleTabChange = (tabId: string) => {
		setActiveTab(tabId)
		onChange?.(tabId)
	}

	const activeItem = items.find((item) => item.id === activeTab)

	return (
		<div className={clsx("w-full", className)}>
			{/* Tab Headers */}
			<div className="border-b border-gray-200">
				<nav className="-mb-px flex space-x-8">
					{items.map((item) => (
						<button
							type="button"
							key={item.id}
							onClick={() => handleTabChange(item.id)}
							className={clsx(
								"py-2 px-1 border-b-2 font-medium text-sm transition-colors",
								activeTab === item.id
									? "border-primary-500 text-primary-600"
									: "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300",
							)}
						>
							{item.label}
						</button>
					))}
				</nav>
			</div>

			{/* Tab Content */}
			<div className="mt-6">{activeItem?.content}</div>
		</div>
	)
}

export default Tabs
