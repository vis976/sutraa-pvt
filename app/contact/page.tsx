// app/contact/page.tsx

export default function ContactPage() {
	return (
		<section className="min-h-screen px-8 md:px-24 py-16 bg-gray-50 text-black">
			<div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
				<div className="space-y-6">
					<h1 className="text-4xl font-bold">Get in Touch</h1>
					<p className="text-lg text-gray-700">
						We&apos;d love to hear from you! Whether you have a question about your order, our products, or just want to say hi, feel free to reach out.
					</p>
					<ul className="space-y-2 text-md text-gray-600">
						<li>
							<strong>Email:</strong> support@yourstore.com
						</li>
						<li>
							<strong>Phone:</strong> +1 (555) 123-4567
						</li>
						<li>
							<strong>Location:</strong> 123 Style Ave, Fashion City
						</li>
					</ul>
				</div>

				<form className="space-y-4">
					<input type="text" placeholder="Your Name" className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-black" />
					<input type="email" placeholder="Your Email" className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-black" />
					<textarea placeholder="Your Message" rows={5} className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-black"></textarea>
					<button className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition">Send Message</button>
				</form>
			</div>
		</section>
	);
}
