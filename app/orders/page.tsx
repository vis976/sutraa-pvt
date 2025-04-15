"use client";

import React, { useEffect, useState } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth, db } from "@/firebase/config";
import { collection, getDocs, query, where, orderBy, Timestamp } from "firebase/firestore/lite";
import { useRouter } from "next/navigation";
import Image from "next/image";

type OrderItem = {
	name: string;
	image: string;
	quantity: number;
	price: number;
};

type Order = {
	id: string;
	name: string;
	email: string;
	phone: string;
	address: string;
	city: string;
	state: string;
	description?: string;
	zip: string;
	userId: string;
	status: string;
	type?: string;
	createdAt: Timestamp;
	items: OrderItem[];
};

const Orders = () => {
	const [user, loading] = useAuthState(auth);
	const [orders, setOrders] = useState<Order[]>([]);
	const [loadingOrders, setLoadingOrders] = useState(true);
	const router = useRouter();

	useEffect(() => {
		if (!loading && !user) {
			router.push("/");
		}
	}, [user, loading, router]);

	useEffect(() => {
		const fetchOrders = async () => {
			if (!user) return;

			try {
				const q = query(collection(db, "orders"), where("userId", "==", user.uid), orderBy("createdAt", "desc"));
				const snapshot = await getDocs(q);
				const data: Order[] = snapshot.docs.map((doc) => {
					const docData = doc.data() as Omit<Order, "id">;
					return {
						id: doc.id,
						...docData,
					};
				});
				setOrders(data);
			} catch (err) {
				console.error("Failed to fetch orders:", err);
			} finally {
				setLoadingOrders(false);
			}
		};

		fetchOrders();
	}, [user]);

	if (loading || loadingOrders) {
		return <div className="p-6">Loading orders...</div>;
	}

	if (orders.length === 0) {
		return <div className="p-6">No orders found.</div>;
	}

	console.log({ orders });

	return (
		<div className="max-w-4xl mx-auto px-6 py-12">
			<h1 className="text-3xl font-bold mb-6">Your Orders</h1>

			<div className="space-y-6">
				{orders.map((order) => (
					<div key={order.id} className="border p-4 rounded-md shadow-sm bg-white">
						<div className="flex justify-between items-center mb-4">
							<div>
								<p className="text-sm text-gray-600">Order ID: {order.id}</p>
								<p className="text-sm text-gray-600">Placed on: {order.createdAt?.toDate?.().toLocaleString() || "Unknown"}</p>
							</div>
							<span className="px-3 py-1 text-sm bg-gray-200 capitalize rounded-full">{order.status}</span>
						</div>

						<p className="font-semibold mb-2">Shipping to: {order.name}</p>
						<p className="text-sm">{order.description && `Description: ${order.description}`}</p>
						<p className="text-sm mb-4">
							{order.address}, {order.city}, {order.state} - {order.zip}
						</p>
						<div className="space-y-2">
							{order.items?.map((item, idx) => (
								<div key={idx} className="flex items-center gap-4">
									<Image src={item.image} alt={item.name} width={64} height={64} className="w-16 h-16 object-cover rounded" />
									<div>
										<p className="font-medium">{item.name}</p>
										<p className="text-sm text-gray-600">
											Qty: {item.quantity} {order?.type == "custom" ? "Price: To Be Decided" : `₹${item.price}`}
										</p>
									</div>
								</div>
							))}
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

export default Orders;
