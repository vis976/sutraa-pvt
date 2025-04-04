"use client";

import Link from "next/link";

const Footer = () => {
	const currentYear = new Date().getFullYear();
	return (
		<footer className="bg-[#357881] text-white px-8 md:px-24 py-12">
			<div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-sm">
				<div>
					<h2 className="text-lg font-bold mb-4">MyShop</h2>
					<p className="text-gray-400">Crafting premium, sustainable clothing for everyone. Stay stylish, stay conscious.</p>
				</div>

				<div>
					<h3 className="font-semibold mb-3">Quick Links</h3>
					<ul className="space-y-2 text-gray-400">
						<li>
							<Link href="/" className="hover:text-white transition">
								Home
							</Link>
						</li>
						<li>
							<Link href="/about" className="hover:text-white transition">
								About
							</Link>
						</li>
						<li>
							<Link href="/contact" className="hover:text-white transition">
								Contact
							</Link>
						</li>
					</ul>
				</div>

				<div>
					<h3 className="font-semibold mb-3">Customer Support</h3>
					<ul className="space-y-2 text-gray-400">
						<li>
							<Link href="#" className="hover:text-white transition">
								FAQs
							</Link>
						</li>
						<li>
							<Link href="#" className="hover:text-white transition">
								Shipping & Returns
							</Link>
						</li>
						<li>
							<Link href="#" className="hover:text-white transition">
								Privacy Policy
							</Link>
						</li>
					</ul>
				</div>

				<div>
					<h3 className="font-semibold mb-3">Stay Connected</h3>
					<form className="flex flex-col space-y-2">
						<input type="email" placeholder="Your email" className="px-4 py-2 rounded bg-white text-black text-sm focus:outline-none" />
						<button className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition text-sm">Subscribe</button>
					</form>
				</div>
			</div>

			<div className="mt-12 pt-6 text-center text-xs text-gray-500">&copy; {currentYear} Varnika. All rights reserved.</div>
		</footer>
	);
};

export default Footer;
