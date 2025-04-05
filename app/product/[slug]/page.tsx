import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { dummyProducts } from "@/constants";

const ProductPage = ({ params }: { params: { slug: string } }) => {
	const product = dummyProducts.find((p) => p.slug === params.slug);

	if (!product) return notFound();

	return (
		<section className="px-4 md:px-24 py-12">
			<div className="grid md:grid-cols-2 gap-12 items-start">
				{/* Product Image */}
				<div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-lg border">
					<Image src={product.image} alt={product.name} fill className="object-cover rounded-2xl transition-transform duration-300 hover:scale-105" />
				</div>

				{/* Product Info */}
				<div className="space-y-6">
					<h1 className="text-3xl font-bold text-gray-900 tracking-tight">{product.name}</h1>
					<p className="text-xl text-gray-700 font-semibold">{product.price}</p>

					{/* Ratings */}
					<div className="flex items-center space-x-2">
						<div className="flex text-yellow-400">
							{Array.from({ length: 5 }).map((_, i) => (
								<span key={i}>★</span>
							))}
						</div>
						<span className="text-sm text-gray-500">(125 reviews)</span>
					</div>

					{/* Description */}
					<p className="text-gray-600 leading-relaxed">{product.description}</p>

					{/* Additional Info (dummy placeholders) */}
					<div className="text-sm text-gray-500 space-y-1">
						<p>• Free shipping over ₹999</p>
						<p>• Dispatches in 1-2 days</p>
						<p>• 7-day return policy</p>
					</div>

					{/* Action Buttons */}
					<div className="flex space-x-4 mt-6">
						<button className="px-24 py-3 cursor-pointer bg-black text-white rounded-md hover:bg-gray-800 transition duration-200">Add to Cart</button>
						{/* <button className="px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-100 transition duration-200">Add to Wishlist</button> */}
					</div>

					{/* Back Link */}
					<Link href="/" className="block mt-6 text-sm text-gray-500 hover:underline">
						← Back to Home
					</Link>
				</div>
			</div>

			{/* Related Products (optional) */}
			{/* <RelatedProducts category={product.category} currentSlug={product.slug} /> */}
		</section>
	);
};

export default ProductPage;
