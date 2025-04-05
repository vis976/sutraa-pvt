"use client";

import { ProductCard } from "@/components/ProductCard";
import { categoryData } from "../../../constants";
import { useParams } from "next/navigation";
import { useMemo } from "react";

const CategoryPage = () => {
	const params = useParams();
	const slug = useMemo(() => params?.slug as string, [params]);

	const products = categoryData[slug];

	if (!products) return <div className="p-12 text-red-500">Category not found.</div>;

	return (
		<div className="px-6 md:px-24 py-12">
			<h1 className="text-3xl font-bold mb-6 capitalize">{slug.replace(/-/g, " ")}</h1>

			<div className="grid grid-cols-2 md:grid-cols-4 gap-6">
				{products.map((product, idx) => (
					<ProductCard key={idx} product={product} />
				))}
			</div>
		</div>
	);
};

export default CategoryPage;
