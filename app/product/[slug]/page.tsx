"use client";

import { useEffect, useState } from "react";
import { useParams, notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { collection, documentId, getDocs, query, where } from "firebase/firestore/lite";
import { db } from "@/firebase/config";
import { useCart } from "@/context/CartContext";

interface Product {
	id: string;
	name: string;
	price: number | string;
	description: string;
	image: string;
}

const ProductPage = () => {
	const params = useParams();
	const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;

	const [product, setProduct] = useState<Product | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	const { cart, addToCart, updateQuantity, removeFromCart } = useCart();

	useEffect(() => {
		const fetchProduct = async () => {
			if (!slug) return;

			try {
				const q = query(collection(db, "products"), where(documentId(), "==", slug));
				const snapshot = await getDocs(q);
				if (!snapshot.empty) {
					const doc = snapshot.docs[0];
					setProduct({ id: doc.id, ...doc.data() } as Product);
				} else {
					setProduct(null);
				}
			} catch (err) {
				console.error(err);
				setError("Failed to fetch product.");
			} finally {
				setLoading(false);
			}
		};

		fetchProduct();
	}, [slug]);

	if (loading) return <p className="p-6">Loading...</p>;
	if (error || !product) return notFound();

	const parsedPrice = typeof product.price === "string" ? parseFloat(product.price) : product.price;
	const cartItem = cart.find((item) => item.id === product.id);
	const quantity = cartItem?.quantity || 0;

	const handleAdd = () => {
		if (quantity === 0) {
			addToCart({
				id: product.id,
				name: product.name,
				price: parsedPrice,
				image: product.image,
				quantity: 1,
			});
		} else {
			updateQuantity(product.id, quantity + 1);
		}
	};

	const handleRemove = () => {
		if (quantity > 1) {
			updateQuantity(product.id, quantity - 1);
		} else if (quantity === 1) {
			removeFromCart(product.id);
		}
	};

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
					<p className="text-xl text-gray-700 font-semibold">₹{product.price}</p>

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

					{/* Additional Info */}
					<div className="text-sm text-gray-500 space-y-1">
						<p>• Free shipping over ₹999</p>
						<p>• Dispatches in 1-2 days</p>
						<p>• 7-day return policy</p>
					</div>

					{/* Cart Actions */}
					<div className="mt-6">
						{quantity === 0 ? (
							<button onClick={handleAdd} className="w-full px-6 py-3 bg-black text-white rounded-md hover:bg-gray-800 transition">
								Add to Cart
							</button>
						) : (
							<div className="flex items-center justify-between max-w-xs border border-black rounded overflow-hidden">
								<button onClick={handleRemove} className="px-4 py-2 text-xl bg-gray-100 hover:bg-gray-200">
									−
								</button>
								<span className="px-6 text-base font-medium">{quantity}</span>
								<button onClick={handleAdd} className="px-4 py-2 text-xl bg-gray-100 hover:bg-gray-200">
									＋
								</button>
							</div>
						)}
					</div>

					{/* Back Link */}
					<Link href="/" className="block mt-6 text-sm text-gray-500 hover:underline">
						← Back to Home
					</Link>
				</div>
			</div>
		</section>
	);
};

export default ProductPage;
