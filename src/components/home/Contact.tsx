import { Mail, MapPin, Phone } from "lucide-react"
import type React from "react"
import { socialLinks, user } from "@/data/mockData"
import SocialLinks from "../common/SocialLinks"
import ContactForm from "../forms/ContactForm"
import { Card, CardContent } from "../ui/Card"
import { Typography } from "../ui/Typography"

const Contact: React.FC = () => {
	return (
		<div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
			<div>
				<Typography variant="h2" className="mb-6">
					Get In Touch
				</Typography>
				<Typography variant="lead" className="mb-8">
					I'm always interested in new opportunities and exciting projects.
					Let's discuss how we can work together.
				</Typography>

				<div className="space-y-6 mb-8">
					<div className="flex items-center gap-4">
						<div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
							<Mail className="w-6 h-6 text-primary-600" />
						</div>
						<div>
							<Typography variant="h6">Email</Typography>
							<Typography variant="small" className="text-gray-600">
								{user.email}
							</Typography>
						</div>
					</div>

					<div className="flex items-center gap-4">
						<div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
							<MapPin className="w-6 h-6 text-primary-600" />
						</div>
						<div>
							<Typography variant="h6">Location</Typography>
							<Typography variant="small" className="text-gray-600">
								{user.location}
							</Typography>
						</div>
					</div>

					<div className="flex items-center gap-4">
						<div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
							<Phone className="w-6 h-6 text-primary-600" />
						</div>
						<div>
							<Typography variant="h6">Phone</Typography>
							<Typography variant="small" className="text-gray-600">
								+1 (555) 123-4567
							</Typography>
						</div>
					</div>
				</div>

				<div>
					<Typography variant="h6" className="mb-4">
						Follow Me
					</Typography>
					<SocialLinks links={socialLinks} size="lg" />
				</div>
			</div>

			<Card>
				<CardContent className="p-8">
					<ContactForm />
				</CardContent>
			</Card>
		</div>
	)
}

export default Contact
