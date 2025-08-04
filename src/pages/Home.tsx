import type React from "react"
import About from "../components/home/About"
import Contact from "../components/home/Contact"
import FeaturedProjects from "../components/home/FeaturedProjects"
import Hero from "../components/home/Hero"
import Skills from "../components/home/Skills"
import Section from "../components/layout/Section"

const Home: React.FC = () => {
	return (
		<div>
			<Hero />
			<Section id="about">
				<About />
			</Section>
			<Section id="skills" className="bg-gray-50">
				<Skills />
			</Section>
			<Section id="projects">
				<FeaturedProjects />
			</Section>
			<Section id="contact" className="bg-gray-50">
				<Contact />
			</Section>
		</div>
	)
}

export default Home
