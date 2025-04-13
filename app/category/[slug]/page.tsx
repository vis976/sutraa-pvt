"use client";

import { ProductCard } from "@/components/ProductCard";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore/lite";
import { db } from "@/firebase/config";
import { Loader2, AlertTriangle } from "lucide-react";

type Product = {
	id: string;
	name: string;
	price: string;
	description: string;
	image: string;
	category: string;
	slug: string;
};

const CategoryPage = () => {
	const params = useParams();
	const [products, setProducts] = useState<Product[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const slug = useMemo(() => params?.slug as string, [params]);

	useEffect(() => {
		const fetchProducts = async () => {
			try {
				const q = query(collection(db, "products"), where("category", "==", slug as string));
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
				setError("Failed to load products. Please try again later.");
			} finally {
				setLoading(false);
			}
		};
		if (slug) fetchProducts();
	}, [slug]);

	if (loading) {
		return (
			<div className="flex justify-center items-center h-60">
				<Loader2 className="animate-spin w-6 h-6 text-gray-500" />
				<span className="ml-2 text-gray-600">Loading...</span>
			</div>
		);
	}

	if (error) {
		return (
			<div className="flex justify-center items-center text-red-500 gap-2 p-6">
				<AlertTriangle className="w-5 h-5" />
				<p>{error}</p>
			</div>
		);
	}

	return (
		<div className="px-6 md:px-24 min-h-80 py-12">
			<h1 className="text-3xl font-bold mb-6 capitalize">{slug.replace(/-/g, " ")}</h1>

			{products.length === 0 ? (
				<div className="text-center text-gray-500 py-20">
					<p className="text-lg">No products found in this category.</p>
				</div>
			) : (
				<div className="grid grid-cols-2 md:grid-cols-4 gap-6">
					{products.map((product, idx) => (
						<ProductCard key={idx} product={product} />
					))}
				</div>
			)}
		</div>
	);
};

export default CategoryPage;
