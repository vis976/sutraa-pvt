// app/about/page.tsx

export default function AboutPage() {
	return (
		<section className="min-h-screen px-8 md:px-24 py-16 bg-white text-black">
			<div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
				<div className="space-y-6">
					<h1 className="text-4xl font-bold">About Us</h1>
					<p className="text-lg text-gray-700 leading-relaxed">
						Welcome to our store! We&apos;re passionate about creating premium-quality clothing that combines style and sustainability. Our team is dedicated to designing pieces that not
						only look great but feel great too.
					</p>
					<p className="text-md text-gray-600">
						Founded in 2024, we&apos;ve grown from a small team into a brand that serves thousands of customers with unique, limited-edition collections. We&apos;re here to redefine how
						fashion feels.
					</p>
				</div>
			</div>
		</section>
	);
}
