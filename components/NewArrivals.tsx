"use client";

import Image from "next/image";
import { useState } from "react";

const newArrivals = [
	{ name: "Printed Kurta", image: "/products/kurta1.jpg", price: "₹1,299" },
	{ name: "Mini Canvas Art", image: "/products/canvas1.jpg", price: "₹499" },
	{ name: "Handwork Tote", image: "/products/tote1.jpg", price: "₹899" },
	{ name: "Abstract Painting", image: "/products/abstract1.jpg", price: "₹1,599" },
];

const fallbackImage = "/public/pexels-dhanno-20702674.jpg";

const NewArrivals = () => {
	return (
		<section className="px-6 md:px-24 py-12">
			<h2 className="text-2xl font-bold mb-6">New Arrivals</h2>
			<div className="grid grid-cols-2 md:grid-cols-4 gap-6">
				{newArrivals.map((item, idx) => (
					<NewArrivalCard key={idx} name={item.name} image={item.image} price={item.price} />
				))}
			</div>
		</section>
	);
};

const NewArrivalCard = ({ name, image, price }: { name: string; image: string; price: string }) => {
	const [imgSrc, setImgSrc] = useState(image);

	return (
		<div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition duration-300">
			<div className="relative w-full h-52">
				<Image src={imgSrc} alt={name} fill className="object-cover h-full" onError={() => setImgSrc(fallbackImage)} />
			</div>
			<div className="p-4">
				<h3 className="text-md font-medium text-gray-800">{name}</h3>
				<p className="text-sm text-gray-500">{price}</p>
			</div>
		</div>
	);
};

export default NewArrivals;
