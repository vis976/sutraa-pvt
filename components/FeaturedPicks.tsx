"use client";

import { ProductCard } from "@/app/category/[slug]/page";
import { dummyProducts } from "@/constants";

const featuredSlugs = ["block-printed-shirt", "landscape-canvas", "womens-printed-top", "mini-portrait-canvas"];

const featuredItems = dummyProducts.filter((product: any) => featuredSlugs.includes(product.slug));

const FeaturedPicks = () => {
	return (
		<section className="px-6 md:px-24 py-12">
			<h2 className="text-2xl font-bold mb-6">Featured Picks</h2>
			<div className="grid grid-cols-2 md:grid-cols-4 gap-6">
				{featuredItems.map((product: any, idx: number) => (
					<ProductCard key={idx} product={product} />
				))}
			</div>
		</section>
	);
};

export default FeaturedPicks;
