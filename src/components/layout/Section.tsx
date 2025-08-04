import { clsx } from "clsx"
import type React from "react"
import Container from "./Container"

interface SectionProps {
	children: React.ReactNode
	id?: string
	className?: string
	containerSize?: "sm" | "md" | "lg" | "xl" | "full"
}

const Section: React.FC<SectionProps> = ({
	children,
	id,
	className,
	containerSize = "lg",
}) => {
	return (
		<section id={id} className={clsx("py-16 lg:py-24", className)}>
			<Container size={containerSize}>{children}</Container>
		</section>
	)
}

export default Section
