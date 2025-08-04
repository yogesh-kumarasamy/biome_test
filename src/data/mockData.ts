import type {
	BlogPost,
	Education,
	Experience,
	Project,
	Skill,
	SocialLink,
	User,
} from "@/types"

export const user: User = {
	name: "John Developer",
	title: "Full Stack Developer",
	bio: "Passionate full-stack developer with 5+ years of experience building modern web applications. I love creating clean, efficient code and solving complex problems.",
	avatar:
		"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
	email: "john@example.com",
	location: "San Francisco, CA",
	socialLinks: [
		{
			id: "1",
			name: "GitHub",
			url: "https://github.com/johndeveloper",
			icon: "Github",
		},
		{
			id: "2",
			name: "LinkedIn",
			url: "https://linkedin.com/in/johndeveloper",
			icon: "Linkedin",
		},
		{
			id: "3",
			name: "Twitter",
			url: "https://twitter.com/johndeveloper",
			icon: "Twitter",
		},
		{ id: "4", name: "Email", url: "mailto:john@example.com", icon: "Mail" },
	],
}

export const projects: Project[] = [
	{
		id: "1",
		title: "E-Commerce Platform",
		description:
			"A full-featured e-commerce platform built with React, Node.js, and PostgreSQL. Features include user authentication, payment processing, inventory management, and admin dashboard.",
		image:
			"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
		technologies: [
			"React",
			"TypeScript",
			"Node.js",
			"PostgreSQL",
			"Stripe",
			"Tailwind CSS",
		],
		githubUrl: "https://github.com/johndeveloper/ecommerce",
		liveUrl: "https://ecommerce-demo.example.com",
		category: "web",
		featured: true,
	},
	{
		id: "2",
		title: "Task Management App",
		description:
			"A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
		image:
			"https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
		technologies: ["React", "Firebase", "Material-UI", "React DnD"],
		githubUrl: "https://github.com/johndeveloper/taskmanager",
		liveUrl: "https://taskmanager-demo.example.com",
		category: "web",
		featured: true,
	},
	{
		id: "3",
		title: "Weather Dashboard",
		description:
			"A responsive weather dashboard that displays current conditions, forecasts, and weather maps for multiple locations.",
		image:
			"https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop",
		technologies: ["React", "TypeScript", "OpenWeather API", "Chart.js"],
		githubUrl: "https://github.com/johndeveloper/weather-dashboard",
		liveUrl: "https://weather-dashboard-demo.example.com",
		category: "web",
		featured: false,
	},
	{
		id: "4",
		title: "Mobile Fitness Tracker",
		description:
			"A React Native app for tracking workouts, nutrition, and fitness goals with offline capabilities.",
		image:
			"https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
		technologies: ["React Native", "TypeScript", "SQLite", "Redux"],
		githubUrl: "https://github.com/johndeveloper/fitness-tracker",
		category: "mobile",
		featured: false,
	},
	{
		id: "5",
		title: "Blog Platform",
		description:
			"A modern blog platform with markdown support, SEO optimization, and content management system.",
		image:
			"https://images.unsplash.com/photo-1486312338219-ce68e2c6e1c9?w=600&h=400&fit=crop",
		technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
		githubUrl: "https://github.com/johndeveloper/blog-platform",
		liveUrl: "https://blog-demo.example.com",
		category: "web",
		featured: true,
	},
	{
		id: "6",
		title: "Data Visualization Tool",
		description:
			"An interactive data visualization tool for analyzing and presenting complex datasets.",
		image:
			"https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
		technologies: ["React", "D3.js", "Python", "Flask"],
		githubUrl: "https://github.com/johndeveloper/data-viz",
		category: "web",
		featured: false,
	},
]

export const skills: Skill[] = [
	// Frontend
	{ id: "1", name: "React", level: 95, category: "frontend", icon: "React" },
	{
		id: "2",
		name: "TypeScript",
		level: 90,
		category: "frontend",
		icon: "FileCode",
	},
	{
		id: "3",
		name: "JavaScript",
		level: 95,
		category: "frontend",
		icon: "FileCode",
	},
	{ id: "4", name: "Next.js", level: 85, category: "frontend", icon: "Globe" },
	{ id: "5", name: "Vue.js", level: 75, category: "frontend", icon: "Globe" },
	{
		id: "6",
		name: "CSS/SCSS",
		level: 90,
		category: "frontend",
		icon: "Palette",
	},
	{
		id: "7",
		name: "Tailwind CSS",
		level: 95,
		category: "frontend",
		icon: "Palette",
	},
	{ id: "8", name: "HTML5", level: 95, category: "frontend", icon: "Code" },

	// Backend
	{ id: "9", name: "Node.js", level: 90, category: "backend", icon: "Server" },
	{
		id: "10",
		name: "Python",
		level: 85,
		category: "backend",
		icon: "FileCode",
	},
	{
		id: "11",
		name: "Express.js",
		level: 90,
		category: "backend",
		icon: "Server",
	},
	{ id: "12", name: "FastAPI", level: 80, category: "backend", icon: "Zap" },
	{ id: "13", name: "GraphQL", level: 75, category: "backend", icon: "Share2" },
	{ id: "14", name: "REST APIs", level: 95, category: "backend", icon: "Link" },

	// Database
	{
		id: "15",
		name: "PostgreSQL",
		level: 85,
		category: "database",
		icon: "Database",
	},
	{
		id: "16",
		name: "MongoDB",
		level: 80,
		category: "database",
		icon: "Database",
	},
	{
		id: "17",
		name: "Redis",
		level: 75,
		category: "database",
		icon: "Database",
	},
	{
		id: "18",
		name: "Prisma",
		level: 85,
		category: "database",
		icon: "Database",
	},

	// Tools
	{ id: "19", name: "Git", level: 95, category: "tools", icon: "GitBranch" },
	{ id: "20", name: "Docker", level: 80, category: "tools", icon: "Package" },
	{ id: "21", name: "AWS", level: 75, category: "tools", icon: "Cloud" },
	{ id: "22", name: "Vercel", level: 90, category: "tools", icon: "Globe" },
	{ id: "23", name: "Webpack", level: 75, category: "tools", icon: "Package" },
	{ id: "24", name: "Vite", level: 85, category: "tools", icon: "Zap" },
]

export const experiences: Experience[] = [
	{
		id: "1",
		title: "Senior Full Stack Developer",
		company: "TechCorp Solutions",
		period: "2022 - Present",
		description: [
			"Lead development of customer-facing web applications serving 100k+ users",
			"Implemented microservices architecture reducing system latency by 40%",
			"Mentored junior developers and conducted code reviews",
			"Collaborated with product team to define technical requirements",
		],
		technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
	},
	{
		id: "2",
		title: "Full Stack Developer",
		company: "StartupXYZ",
		period: "2020 - 2022",
		description: [
			"Built and maintained e-commerce platform from MVP to production",
			"Developed RESTful APIs and integrated third-party payment systems",
			"Optimized database queries improving application performance by 60%",
			"Implemented automated testing and CI/CD pipelines",
		],
		technologies: ["React", "Node.js", "MongoDB", "Stripe", "Docker"],
	},
	{
		id: "3",
		title: "Frontend Developer",
		company: "WebAgency Pro",
		period: "2019 - 2020",
		description: [
			"Developed responsive websites for various clients",
			"Collaborated with designers to implement pixel-perfect UIs",
			"Optimized websites for SEO and performance",
			"Maintained and updated legacy codebases",
		],
		technologies: ["JavaScript", "React", "SCSS", "WordPress"],
	},
]

export const education: Education[] = [
	{
		id: "1",
		degree: "Bachelor of Science in Computer Science",
		school: "University of Technology",
		period: "2015 - 2019",
		description:
			"Graduated with honors. Relevant coursework: Data Structures, Algorithms, Software Engineering, Database Systems.",
	},
	{
		id: "2",
		degree: "Full Stack Web Development Bootcamp",
		school: "Code Academy",
		period: "2019",
		description:
			"Intensive 6-month program covering modern web development technologies and best practices.",
	},
]

export const blogPosts: BlogPost[] = [
	{
		id: "1",
		title: "Building Scalable React Applications",
		excerpt:
			"Learn best practices for structuring and scaling React applications for production use.",
		content: "Full content would go here...",
		publishedAt: "2024-01-15",
		tags: ["React", "JavaScript", "Architecture"],
		readTime: 8,
		image:
			"https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop",
	},
	{
		id: "2",
		title: "TypeScript Best Practices in 2024",
		excerpt:
			"Discover the latest TypeScript features and how to use them effectively in your projects.",
		content: "Full content would go here...",
		publishedAt: "2024-01-08",
		tags: ["TypeScript", "JavaScript", "Best Practices"],
		readTime: 6,
		image:
			"https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600&h=400&fit=crop",
	},
	{
		id: "3",
		title: "Optimizing Web Performance",
		excerpt:
			"Tips and techniques for improving website performance and user experience.",
		content: "Full content would go here...",
		publishedAt: "2024-01-01",
		tags: ["Performance", "Web Development", "Optimization"],
		readTime: 10,
		image:
			"https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
	},
]

export const socialLinks: SocialLink[] = user.socialLinks
