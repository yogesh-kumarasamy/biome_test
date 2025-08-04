import type React from "react"
import { socialLinks } from "@/data/mockData"
import SocialLinks from "../common/SocialLinks"
import Container from "./Container"
import Copyright from "./Copyright"
import FooterLink from "./FooterLink"
import FooterSection from "./FooterSection"

const Footer: React.FC = () => {
	const currentYear = new Date().getFullYear()

	return (
		<footer className="bg-gray-900 text-white">
			<Container>
				<div className="py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
					{/* About Section */}
					<FooterSection title="About">
						<p className="text-gray-300 text-sm leading-relaxed">
							A passionate full-stack developer creating amazing web experiences
							with modern technologies and best practices.
						</p>
						<div className="mt-4">
							<SocialLinks links={socialLinks} variant="light" />
						</div>
					</FooterSection>

					{/* Quick Links */}
					<FooterSection title="Quick Links">
						<div className="space-y-2">
							<FooterLink href="/">Home</FooterLink>
							<FooterLink href="/about">About</FooterLink>
							<FooterLink href="/portfolio">Portfolio</FooterLink>
							<FooterLink href="/blog">Blog</FooterLink>
							<FooterLink href="/contact">Contact</FooterLink>
						</div>
					</FooterSection>

					{/* Services */}
					<FooterSection title="Services">
						<div className="space-y-2">
							<FooterLink href="/portfolio">Web Development</FooterLink>
							<FooterLink href="/portfolio">Mobile Apps</FooterLink>
							<FooterLink href="/portfolio">UI/UX Design</FooterLink>
							<FooterLink href="/contact">Consulting</FooterLink>
						</div>
					</FooterSection>

					{/* Contact Info */}
					<FooterSection title="Get in Touch">
						<div className="space-y-2 text-sm text-gray-300">
							<p>San Francisco, CA</p>
							<p>john@example.com</p>
							<p>+1 (555) 123-4567</p>
						</div>
					</FooterSection>
				</div>

				<div className="border-t border-gray-800 py-6">
					<Copyright year={currentYear} />
				</div>
			</Container>
		</footer>
	)
}

export default Footer
