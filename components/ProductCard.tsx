"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

export const ProductCard = ({ product }: { product: { id: string; image: string; name: string; price: string; slug: string } }) => {
	const [imgSrc, setImgSrc] = useState(product.image);
	const fallbackImage = "/pexels-dhanno-20702674.jpg";

	const { cart, addToCart, updateQuantity, removeFromCart } = useCart();

	const parsedPrice = typeof product.price === "string" ? parseFloat(product.price) : product.price;

	const cartItem = cart.find((item) => item.id === product.id);
	const quantity = cartItem?.quantity || 0;

	const handleAdd = (e: React.MouseEvent) => {
		e.preventDefault();
		if (quantity === 0) {
			addToCart({ ...product, price: parsedPrice, quantity: 1 });
		} else {
			updateQuantity(product.id, quantity + 1);
		}
	};

	const handleRemove = (e: React.MouseEvent) => {
		e.preventDefault();
		if (quantity > 1) {
			updateQuantity(product.id, quantity - 1);
		} else if (quantity === 1) {
			removeFromCart(product.id);
		}
	};

	return (
		<Link href={`/product/${product.id}`} className="bg-white rounded-xl shadow overflow-hidden group hover:shadow-md transition">
			<div className="relative w-full h-52">
				<Image src={imgSrc} alt={product.name} fill className="object-cover transition-transform duration-300 group-hover:scale-105" onError={() => setImgSrc(fallbackImage)} />
			</div>
			<div className="p-4 space-y-2">
				<h3 className="text-md font-medium text-gray-900">{product.name}</h3>
				<p className="text-sm text-gray-600">₹{product.price}</p>

				{quantity === 0 ? (
					<button onClick={handleAdd} className="w-full mt-2 px-4 py-1.5 border border-black text-sm rounded hover:bg-black hover:text-white transition-all">
						Add to Cart
					</button>
				) : (
					<div className="flex items-center justify-between mt-2 border border-black rounded overflow-hidden">
						<button onClick={handleRemove} className="px-3 py-1 text-lg bg-gray-100 hover:bg-gray-200">
							−
						</button>
						<span className="px-4 text-sm font-medium">{quantity}</span>
						<button onClick={handleAdd} className="px-3 py-1 text-lg bg-gray-100 hover:bg-gray-200">
							＋
						</button>
					</div>
				)}
			</div>
		</Link>
	);
};
