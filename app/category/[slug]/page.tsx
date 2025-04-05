"use client";

import { categoryData } from "../../../constants";
import Image from "next/image";
import { useState } from "react";
import { useParams } from "next/navigation";
import { useMemo } from "react";
import Link from "next/link";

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

export const ProductCard = ({ product }: { product: { image: string; name: string; price: string; slug: string } }) => {
	const [imgSrc, setImgSrc] = useState(product.image);
	const fallbackImage = "/pexels-dhanno-20702674.jpg";
	return (
		<Link href={`/product/${product.slug}`} className="bg-white rounded-xl shadow overflow-hidden">
			<div className="relative w-full h-52">
				<Image src={imgSrc} alt={product.name} fill className="object-cover" onError={() => setImgSrc(fallbackImage)} />
			</div>
			<div className="p-4">
				<h3 className="text-md font-medium text-gray-900">{product.name}</h3>
				<p className="text-sm text-gray-600">{product.price}</p>
			</div>
		</Link>
	);
};
