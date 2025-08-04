import { Calendar, Clock, Tag } from "lucide-react"
import type React from "react"
import Section from "../components/layout/Section"
import { Badge } from "../components/ui/Badge"
import { Card, CardContent } from "../components/ui/Card"
import { Typography } from "../components/ui/Typography"
import { blogPosts } from "../data/mockData"

const Blog: React.FC = () => {
	const formatDate = (dateString: string) => {
		return new Date(dateString).toLocaleDateString("en-US", {
			year: "numeric",
			month: "long",
			day: "numeric",
		})
	}

	return (
		<div>
			{/* Hero Section */}
			<Section className="bg-gradient-to-br from-gray-50 to-gray-100">
				<div className="text-center">
					<Typography variant="h1" className="mb-4">
						Blog & Articles
					</Typography>
					<Typography variant="lead" className="max-w-2xl mx-auto">
						Sharing insights, tutorials, and thoughts on web development,
						technology trends, and best practices.
					</Typography>
				</div>
			</Section>

			{/* Blog Posts */}
			<Section>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{blogPosts.map((post) => (
						<Card key={post.id} hover className="h-full flex flex-col">
							{post.image && (
								<div className="overflow-hidden rounded-t-lg">
									<img
										src={post.image}
										alt={post.title}
										className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
									/>
								</div>
							)}

							<CardContent className="flex-1 p-6">
								<div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
									<div className="flex items-center gap-1">
										<Calendar className="w-4 h-4" />
										{formatDate(post.publishedAt)}
									</div>
									<div className="flex items-center gap-1">
										<Clock className="w-4 h-4" />
										{post.readTime} min read
									</div>
								</div>

								<Typography variant="h5" className="mb-3">
									{post.title}
								</Typography>

								<Typography
									variant="p"
									className="text-gray-600 mb-4 line-clamp-3"
								>
									{post.excerpt}
								</Typography>

								<div className="flex flex-wrap gap-2">
									{post.tags.map((tag) => (
										<Badge key={tag} variant="secondary" size="sm">
											<Tag className="w-3 h-3 mr-1" />
											{tag}
										</Badge>
									))}
								</div>
							</CardContent>
						</Card>
					))}
				</div>

				{blogPosts.length === 0 && (
					<div className="text-center py-12">
						<Typography variant="h5" className="text-gray-500 mb-4">
							No blog posts yet
						</Typography>
						<Typography variant="p" className="text-gray-400">
							Check back soon for new articles and insights.
						</Typography>
					</div>
				)}
			</Section>
		</div>
	)
}

export default Blog
