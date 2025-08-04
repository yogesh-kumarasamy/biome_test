import { Send } from "lucide-react"
import type React from "react"
import { useState } from "react"
import type { ContactForm as ContactFormType } from "@/types"
import { Button } from "../ui/Button"
import { Input } from "../ui/Input"
import { Textarea } from "../ui/Textarea"
import { Typography } from "../ui/Typography"

const ContactForm: React.FC = () => {
	const [formData, setFormData] = useState<ContactFormType>({
		name: "",
		email: "",
		subject: "",
		message: "",
	})
	const [isSubmitting, setIsSubmitting] = useState(false)

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
	) => {
		const { name, value } = e.target
		setFormData((prev) => ({ ...prev, [name]: value }))
	}

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		setIsSubmitting(true)

		// Simulate form submission
		await new Promise((resolve) => setTimeout(resolve, 2000))

		// Reset form
		setFormData({ name: "", email: "", subject: "", message: "" })
		setIsSubmitting(false)

		// Show success message (in a real app, you'd handle this properly)
		alert("Message sent successfully!")
	}

	return (
		<div>
			<Typography variant="h4" className="mb-6">
				Send Message
			</Typography>

			<form onSubmit={handleSubmit} className="space-y-6">
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					<Input
						label="Name"
						name="name"
						value={formData.name}
						onChange={handleChange}
						required
						placeholder="Your full name"
					/>
					<Input
						label="Email"
						type="email"
						name="email"
						value={formData.email}
						onChange={handleChange}
						required
						placeholder="your.email@example.com"
					/>
				</div>

				<Input
					label="Subject"
					name="subject"
					value={formData.subject}
					onChange={handleChange}
					required
					placeholder="What's this about?"
				/>

				<Textarea
					label="Message"
					name="message"
					value={formData.message}
					onChange={handleChange}
					required
					rows={5}
					placeholder="Tell me about your project or idea..."
				/>

				<Button
					type="submit"
					size="lg"
					className="w-full"
					isLoading={isSubmitting}
				>
					<Send className="w-5 h-5 mr-2" />
					Send Message
				</Button>
			</form>
		</div>
	)
}

export default ContactForm
