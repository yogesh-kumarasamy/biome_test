import type React from "react"
import Contact from "../components/home/Contact"
import Section from "../components/layout/Section"

const ContactPage: React.FC = () => {
	return (
		<div>
			<Section className="pt-24">
				<Contact />
			</Section>
		</div>
	)
}

export default ContactPage
