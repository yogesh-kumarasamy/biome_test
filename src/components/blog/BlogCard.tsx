import { Calendar, Clock } from "lucide-react"
import type React from "react"
import type { BlogPost } from "@/types"
import { Badge } from "../ui/Badge"
import { Card, CardContent } from "../ui/Card"
import { Typography } from "../ui/Typography"

interface BlogCardProps {
	post: BlogPost
	onClick?: () => void
}

const BlogCard: React.FC<BlogCardProps> = ({ post, onClick }) => {
	const formatDate = (dateString: string) => {
		return new Date(dateString).toLocaleDateString("en-US", {
			year: "numeric",
			month: "short",
			day: "numeric",
		})
	}

	return (
		<Card hover className="h-full cursor-pointer" onClick={onClick}>
			{post.image && (
				<div className="overflow-hidden rounded-t-lg">
					<img
						src={post.image}
						alt={post.title}
						className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
					/>
				</div>
			)}

			<CardContent className="p-6">
				<div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
					<div className="flex items-center gap-1">
						<Calendar className="w-4 h-4" />
						{formatDate(post.publishedAt)}
					</div>
					<div className="flex items-center gap-1">
						<Clock className="w-4 h-4" />
						{post.readTime} min
					</div>
				</div>

				<Typography variant="h6" className="mb-3 line-clamp-2">
					{post.title}
				</Typography>

				<Typography variant="small" className="text-gray-600 mb-4 line-clamp-3">
					{post.excerpt}
				</Typography>

				<div className="flex flex-wrap gap-2">
					{post.tags.slice(0, 3).map((tag) => (
						<Badge key={tag} variant="secondary" size="sm">
							{tag}
						</Badge>
					))}
					{post.tags.length > 3 && (
						<Badge variant="secondary" size="sm">
							+{post.tags.length - 3}
						</Badge>
					)}
				</div>
			</CardContent>
		</Card>
	)
}

export default BlogCard
