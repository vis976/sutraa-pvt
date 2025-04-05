"use client";

import { ProductCard } from "@/app/category/[slug]/page";
import { dummyProducts } from "@/constants";

const arrivalSlugs = ["printed-kurta", "mini-canvas-art", "handwork-tote", "abstract-painting"];

const newArrivals = dummyProducts.filter((product: any) => arrivalSlugs.includes(product.slug));

const NewArrivals = () => {
	return (
		<section className="px-6 md:px-24 py-12">
			<h2 className="text-2xl font-bold mb-6">New Arrivals</h2>
			<div className="grid grid-cols-2 md:grid-cols-4 gap-6">
				{newArrivals.map((product: any, idx: number) => (
					<ProductCard key={idx} product={product} />
				))}
			</div>
		</section>
	);
};

export default NewArrivals;
