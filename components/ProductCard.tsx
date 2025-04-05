import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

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
