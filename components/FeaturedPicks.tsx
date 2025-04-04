"use client";

import Image from "next/image";
import { useState } from "react";

const featuredItems = [
	{ name: "Block Printed Shirt", image: "/products/shirt1.jpg", price: "₹1,199" },
	{ name: "Landscape Canvas", image: "/products/landscape.jpg", price: "₹1,499" },
	{ name: "Women's Printed Top", image: "/products/top1.jpg", price: "₹799" },
	{ name: "Mini Portrait Canvas", image: "/products/mini.jpg", price: "₹599" },
];

const fallbackImage = "/public/pexels-dhanno-20702674.jpg";

const FeaturedPicks = () => {
	return (
		<section className="px-6 md:px-24 py-12">
			<h2 className="text-2xl font-bold mb-6">Featured Picks</h2>
			<div className="grid grid-cols-2 md:grid-cols-4 gap-6">
				{featuredItems.map((item, idx) => (
					<FeaturedItemCard key={idx} name={item.name} image={item.image} price={item.price} />
				))}
			</div>
		</section>
	);
};

const FeaturedItemCard = ({ name, image, price }: { name: string; image: string; price: string }) => {
	const [imgSrc, setImgSrc] = useState(image);

	return (
		<div className="bg-gray-100 rounded-xl overflow-hidden shadow hover:shadow-md transition duration-300">
			<div className="relative w-full h-52">
				<Image src={imgSrc} alt={name} fill className="object-cover" onError={() => setImgSrc(fallbackImage)} />
			</div>
			<div className="p-4">
				<h3 className="text-md font-medium text-gray-900">{name}</h3>
				<p className="text-sm text-gray-600">{price}</p>
			</div>
		</div>
	);
};

export default FeaturedPicks;
