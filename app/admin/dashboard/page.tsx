"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, doc, deleteDoc, query, orderBy, Timestamp } from "firebase/firestore/lite";
import { db, signOutUser } from "@/firebase/config";
import Image from "next/image";
import Link from "next/link";

type Product = {
	id: string;
	name: string;
	price: string;
	description: string;
	image: string;
	category: string;
};

type Order = {
	id: string;
	uid: string;
	name: string;
	email: string;
	address: string;
	city: string;
	state: string;
	pincode: string;
	phone: string;
	createdAt?: Timestamp;
	status?: string;
	items?: [];
};

export default function AdminDashboard() {
	const [activeTab, setActiveTab] = useState<"products" | "orders">("products");

	const [products, setProducts] = useState<Product[]>([]);
	const [orders, setOrders] = useState<Order[]>([]);
	const [loadingProducts, setLoadingProducts] = useState(true);
	const [loadingOrders, setLoadingOrders] = useState(true);

	useEffect(() => {
		const fetchProducts = async () => {
			const q = query(collection(db, "products"), orderBy("category"));
			const querySnapshot = await getDocs(q);
			const allProducts = querySnapshot.docs.map((doc) => ({
				...doc.data(),
				id: doc.id,
			})) as Product[];
			setProducts(allProducts);
			setLoadingProducts(false);
		};

		const fetchOrders = async () => {
			const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
			const snapshot = await getDocs(q);
			const allOrders = snapshot.docs.map((doc) => ({
				...doc.data(),
				id: doc.id,
			})) as Order[];
			setOrders(allOrders);
			setLoadingOrders(false);
		};

		fetchProducts();
		fetchOrders();
	}, []);

	const handleDelete = async (id: string) => {
		const confirm = window.confirm("Are you sure you want to delete this product?");
		if (!confirm) return;
		await deleteDoc(doc(db, "products", id));
		setProducts((prev) => prev.filter((p) => p.id !== id));
	};

	const grouped = products.reduce((acc: Record<string, Product[]>, product) => {
		if (!acc[product.category]) acc[product.category] = [];
		acc[product.category].push(product);
		return acc;
	}, {});

	const signoutHandler = async () => {
		await signOutUser();
	};

	console.log({ orders });

	return (
		<div className="p-6 max-w-6xl mx-auto space-y-8">
			<div className="flex justify-between items-center">
				<h1 className="text-2xl font-bold">Admin Dashboard</h1>
				<button className="px-8 py-2 hover:bg-black hover:text-white border border-black transition-colors duration-300 cursor-pointer" onClick={signoutHandler}>
					Logout
				</button>
			</div>

			<div className="flex space-x-4 mb-4">
				<button className={`px-4 py-2 rounded ${activeTab === "products" ? "bg-black text-white" : "border border-black"}`} onClick={() => setActiveTab("products")}>
					Products
				</button>
				<button className={`px-4 py-2 rounded ${activeTab === "orders" ? "bg-black text-white" : "border border-black"}`} onClick={() => setActiveTab("orders")}>
					Orders
				</button>
			</div>

			{/* PRODUCTS TAB */}
			{activeTab === "products" && (
				<div className="space-y-6">
					<div className="flex justify-between items-center">
						<h2 className="text-xl font-semibold">All Products</h2>
						<Link href="/admin/upload" className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800">
							+ Add New Product
						</Link>
					</div>

					{loadingProducts ? (
						<p>Loading products...</p>
					) : (
						Object.entries(grouped).map(([category, items]) => (
							<div key={category} className="space-y-4">
								<h3 className="text-lg font-semibold capitalize text-gray-700">{category}</h3>
								<div className="grid md:grid-cols-3 gap-6">
									{items.map((product) => (
										<div key={product.id} className="border rounded-xl p-4 space-y-2 shadow-sm relative">
											<Image src={product.image} alt={product.name} width={300} height={300} className="rounded-md w-full h-60 object-cover" />
											<h4 className="font-bold">{product.name}</h4>
											<p className="text-sm text-gray-600">{product.description}</p>
											<p className="font-semibold text-gray-800">₹{product.price}</p>
											<div className="flex space-x-2 mt-2">
												<Link href={`/admin/edit/${product.id}`} className="px-3 py-1 border rounded text-sm">
													Edit
												</Link>
												<button onClick={() => handleDelete(product.id)} className="px-3 py-1 text-red-600 border border-red-600 rounded text-sm">
													Delete
												</button>
											</div>
										</div>
									))}
								</div>
							</div>
						))
					)}

					{!loadingProducts && products.length === 0 && (
						<div className="text-lg text-black/70 text-center py-20">
							<p>No products</p>
						</div>
					)}
				</div>
			)}

			{/* ORDERS TAB */}
			{activeTab === "orders" && (
				<div className="space-y-6">
					<h2 className="text-xl font-semibold">All Orders</h2>
					{loadingOrders ? (
						<p>Loading orders...</p>
					) : orders.length > 0 ? (
						<div className="space-y-4">
							{orders.map((order) => (
								<div key={order.id} className="border p-4 rounded-md shadow-sm space-y-4">
									<div>
										<div>
											<p>
												<strong>Name:</strong> {order.name}
											</p>
											<p>
												<strong>Email:</strong> {order.email}
											</p>
										</div>
										<p>
											<strong>Phone:</strong> {order.phone}
										</p>
										<p>
											<strong>Address:</strong> {order.address}, {order.city}, {order.state} - {order.pincode}
										</p>
										<p className="text-sm text-gray-500">
											<strong>Order ID:</strong> {order.id}
										</p>

										<p className="text-sm text-gray-500">
											<strong>Order Status: </strong>
											{order.status}
										</p>
										<p className="text-sm text-gray-500">
											<strong>Placed on: </strong>
											{order.createdAt?.toDate?.().toLocaleString() || "Unknown"}
										</p>
									</div>

									{/* 🛍 Show ordered products */}
									{order.items && order.items.length > 0 && (
										<div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
											{order.items.map((item: Product, index: number) => (
												<div key={index} className="border rounded p-2 space-y-1 text-sm text-center">
													<Image src={item.image} alt={item.name} className="w-full h-32 object-cover rounded" />
													<p className="font-medium">{item.name}</p>
													<p>₹{item.price}</p>
												</div>
											))}
										</div>
									)}
								</div>
							))}
						</div>
					) : (
						<p>No orders yet.</p>
					)}
				</div>
			)}
		</div>
	);
}
