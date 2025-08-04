import { ArrowDown, Download } from "lucide-react"
import type React from "react"
import { user } from "@/data/mockData"
import Container from "../layout/Container"
import { Button } from "../ui/Button"
import { Typography } from "../ui/Typography"

const Hero: React.FC = () => {
	const scrollToAbout = () => {
		const aboutSection = document.getElementById("about")
		aboutSection?.scrollIntoView({ behavior: "smooth" })
	}
	const z = (x: number): number => x
	console.log(z(5))

	return (
		<section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
			<Container>
				<div className="text-center max-w-4xl mx-auto">
					<div className="mb-8">
						<img
							src={user.avatar}
							alt={user.name}
							className="w-32 h-32 rounded-full mx-auto mb-6 shadow-lg"
						/>
					</div>

					<Typography variant="h1" className="mb-6 text-gradient">
						Hi, I'm {user.name}
					</Typography>

					<Typography variant="h3" className="mb-6 text-gray-600 font-normal">
						{user.title}
					</Typography>

					<Typography variant="lead" className="mb-8 max-w-2xl mx-auto">
						{user.bio}
					</Typography>

					<div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
						<Button size="lg" className="shadow-glow">
							<Download className="w-5 h-5 mr-2" />
							Download CV
						</Button>
						<Button variant="outline" size="lg" onClick={scrollToAbout}>
							Learn More
						</Button>
					</div>

					<div className="animate-bounce">
						<button
							type="button"
							onClick={scrollToAbout}
							className="text-gray-400 hover:text-primary-600 transition-colors"
							aria-label="Scroll to about section"
						>
							<ArrowDown className="w-6 h-6 mx-auto" />
						</button>
					</div>
				</div>
				<a href="https://webaim.org/" accesskey="s">
					WebAIM.org
				</a>
			</Container>
		</section>
	)
}

export default Hero
