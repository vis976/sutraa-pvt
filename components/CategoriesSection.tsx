"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const categories = [
	{ name: "Handwork Art", image: "https://storage.googleapis.com/my-shop-cloth.appspot.com/logos/pexels-allanglezg-31505799.jpg" },
	{
		name: "Men Kurta & Shirts",
		image: "https://firebasestorage.googleapis.com/v0/b/my-shop-cloth.appspot.com/o/products%2Fc3d920d8-2fe9-415e-ac38-3088235a49fe%2FWhatsApp%20Image%202025-04-13%20at%2015.08.53.jpeg?alt=media&token=aa8102b6-2070-4d03-93b0-d900241dffda",
	},
	{ name: "Women", image: "https://storage.googleapis.com/my-shop-cloth.appspot.com/logos/pexels-mk-1182794846-22064214.jpg" },
	{ name: "Canvas Paints", image: "https://storage.googleapis.com/my-shop-cloth.appspot.com/logos/pexels-roman-odintsov-8189153.jpg" },
	{ name: "Mini Canvas", image: "https://storage.googleapis.com/my-shop-cloth.appspot.com/logos/pexels-alikiso-26274828.jpg" },
	{
		name: "Custom Order",
		image: "https://storage.googleapis.com/my-shop-cloth.appspot.com/logos/pexels-karolina-grabowska-7283266.jpg",
		link: "/category/custom-order",
	},
];

const fallbackImage = "/pexels-dhanno-20702674.jpg";

const CategoriesSection = () => {
	return (
		<section className="px-6 md:px-24 py-12">
			<h2 className="text-2xl font-bold mb-6">Shop by Categories</h2>
			<div className="flex space-x-12 overflow-x-auto scrollbar-hide">
				{categories.map((cat, idx) => (
					<Link key={idx} href={cat.link || `/category/${encodeURIComponent(cat.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"))}`}>
						<CategoryCard name={cat.name} image={cat.image} />
					</Link>
				))}
			</div>
		</section>
	);
};

const CategoryCard = ({ name, image }: { name: string; image: string }) => {
	const [imgSrc, setImgSrc] = useState(image);

	return (
		<div className="flex-shrink-0 w-40 md:w-48 text-center cursor-pointer group" onClick={() => console.log("Category clicked")}>
			<div className="relative w-full h-40 md:h-48 rounded-lg overflow-hidden bg-white shadow-md group-hover:scale-105 transition-transform">
				<Image src={imgSrc} alt={name} fill className="object-cover" onError={() => setImgSrc(fallbackImage)} />
			</div>
			<p className="mt-3 text-sm md:text-base font-medium text-gray-700 group-hover:text-black transition">{name}</p>
		</div>
	);
};

export default CategoriesSection;
