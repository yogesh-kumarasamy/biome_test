export interface Project {
	id: string
	title: string
	description: string
	image: string
	technologies: string[]
	githubUrl?: string
	liveUrl?: string
	category: "web" | "mobile" | "desktop" | "other"
	featured: boolean
}

export interface Skill {
	id: string
	name: string
	level: number
	category: "frontend" | "backend" | "tools" | "database" | "other"
	icon?: string
}

export interface Experience {
	id: string
	title: string
	company: string
	period: string
	description: string[]
	technologies: string[]
}

export interface Education {
	id: string
	degree: string
	school: string
	period: string
	description?: string
}

export interface BlogPost {
	id: string
	title: string
	excerpt: string
	content: string
	publishedAt: string
	tags: string[]
	readTime: number
	image?: string
}

export interface ContactForm {
	name: string
	email: string
	subject: string
	message: string
}

export interface SocialLink {
	id: string
	name: string
	url: string
	icon: string
}

export interface NavigationItem {
	id: string
	label: string
	href: string
	icon?: string
}

export interface Theme {
	isDark: boolean
}

export interface User {
	name: string
	title: string
	bio: string
	avatar: string
	email: string
	location: string
	socialLinks: SocialLink[]
}

export type ButtonVariant =
	| "primary"
	| "secondary"
	| "outline"
	| "ghost"
	| "destructive"
export type ButtonSize = "sm" | "md" | "lg"
export type InputVariant = "default" | "error" | "success"
export type AlertType = "info" | "success" | "warning" | "error"
export type ModalSize = "sm" | "md" | "lg" | "xl"
export type ToastType = "success" | "error" | "warning" | "info"

export interface ToastMessage {
	id: string
	type: ToastType
	title: string
	message: string
	duration?: number
}
