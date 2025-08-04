import { clsx } from "clsx"
import type React from "react"

interface AvatarProps {
	src?: string
	alt?: string
	size?: "sm" | "md" | "lg" | "xl"
	className?: string
	fallback?: string
}

export const Avatar: React.FC<AvatarProps> = ({
	src,
	alt = "Avatar",
	size = "md",
	className,
	fallback,
}) => {
	const sizeClasses = {
		sm: "w-8 h-8 text-sm",
		md: "w-10 h-10 text-base",
		lg: "w-12 h-12 text-lg",
		xl: "w-16 h-16 text-xl",
	}

	const getInitials = (name?: string) => {
		if (!name) return "U"
		return name
			.split(" ")
			.map((n) => n[0])
			.join("")
			.toUpperCase()
			.slice(0, 2)
	}

	if (src) {
		return (
			<img
				src={src}
				alt={alt}
				className={clsx(
					"rounded-full object-cover",
					sizeClasses[size],
					className,
				)}
			/>
		)
	}

	return (
		<div
			className={clsx(
				"rounded-full bg-gray-300 flex items-center justify-center font-medium text-gray-700",
				sizeClasses[size],
				className,
			)}
		>
			{getInitials(fallback)}
		</div>
	)
}
