import type React from "react"
import type { BlogPost } from "@/types"
import BlogCard from "./BlogCard"

interface BlogGridProps {
	posts: BlogPost[]
	columns?: 1 | 2 | 3
	onPostClick?: (post: BlogPost) => void
}

const BlogGrid: React.FC<BlogGridProps> = ({
	posts,
	columns = 3,
	onPostClick,
}) => {
	const gridClasses = {
		1: "grid-cols-1",
		2: "grid-cols-1 md:grid-cols-2",
		3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
	}

	return (
		<div className={`grid ${gridClasses[columns]} gap-8`}>
			{posts.map((post) => (
				<BlogCard
					key={post.id}
					post={post}
					onClick={() => onPostClick?.(post)}
				/>
			))}
		</div>
	)
}

export default BlogGrid
