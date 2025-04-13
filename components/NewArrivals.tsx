"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore/lite";
import { db } from "@/firebase/config";
import { ProductCard } from "./ProductCard";

type Product = {
	id: string;
	name: string;
	price: string;
	description: string;
	image: string;
	category: string;
	slug: string;
	tags: string[];
};

const NewArrivals = () => {
	const [products, setProducts] = useState<Product[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		const fetchNewArrivals = async () => {
			try {
				const q = query(collection(db, "products"), where("tags", "array-contains", "new-arrival"));
				const snapshot = await getDocs(q);
				const fetched: Product[] = snapshot.docs.map((doc) => {
					const data = doc.data() as Omit<Product, "id">;
					return {
						...data,
						id: doc.id,
					};
				});
				setProducts(fetched);
			} catch (err) {
				console.error(err);
				setError("Failed to load new arrivals.");
			} finally {
				setLoading(false);
			}
		};

		fetchNewArrivals();
	}, []);

	if (loading) return <p className="p-6">Loading...</p>;
	if (error) return <p className="p-6 text-red-500">{error}</p>;

	return (
		<section className="px-6 md:px-24 py-12">
			<h2 className="text-2xl font-bold mb-6">New Arrivals</h2>
			{products.length === 0 ? (
				<p className="text-gray-600">No new arrivals yet.</p>
			) : (
				<div className="grid grid-cols-2 md:grid-cols-4 gap-6">
					{products.map((product, idx) => (
						<ProductCard key={idx} product={product} />
					))}
				</div>
			)}
		</section>
	);
};

export default NewArrivals;
