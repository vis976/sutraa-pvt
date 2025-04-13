"use client";

import { useAuthState } from "react-firebase-hooks/auth";
import { auth, db } from "@/firebase/config";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore/lite";
import { useCart } from "@/context/CartContext";

const CheckoutPage = () => {
	const [user, loading] = useAuthState(auth);
	const router = useRouter();

	const { cart, clearCart } = useCart();

	const [form, setForm] = useState({
		name: "",
		email: "",
		phone: "",
		address: "",
		city: "",
		state: "",
		zip: "",
	});

	const [submitting, setSubmitting] = useState(false);

	useEffect(() => {
		if (!loading && !user) {
			router.push("/");
		}
		if (user) {
			setForm((prev) => ({
				...prev,
				email: user.email || "",
				name: user.displayName || "",
			}));
		}
	}, [user, loading, router]);

	const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		const { name, value } = e.target;
		setForm((prev) => ({ ...prev, [name]: value }));
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (cart.length === 0) {
			alert("Your cart is empty!");
			return;
		}

		try {
			setSubmitting(true);
			const orderData = {
				...form,
				userId: user?.uid,
				createdAt: serverTimestamp(),
				status: "pending",
				items: cart.map((item) => ({
					id: item.id,
					name: item.name,
					price: item.price,
					quantity: item.quantity,
					image: item.image,
				})),
			};

			await addDoc(collection(db, "orders"), orderData);
			clearCart();
			alert("Order placed successfully!");
			router.push("/orders");
		} catch (err) {
			console.error("Failed to place order:", err);
			alert("Something went wrong. Please try again.");
		} finally {
			setSubmitting(false);
		}
	};

	if (loading) return <p className="p-6">Loading...</p>;

	return (
		<div className="max-w-3xl mx-auto px-6 py-12">
			<h1 className="text-3xl font-bold mb-8">Checkout</h1>

			<form onSubmit={handleSubmit} className="space-y-6">
				<div>
					<label className="block mb-1 font-medium">Full Name</label>
					<input type="text" name="name" value={form.name} onChange={handleChange} required className="w-full border rounded-md px-4 py-2" />
				</div>

				<div>
					<label className="block mb-1 font-medium">Email</label>
					<input type="email" name="email" value={form.email} onChange={handleChange} required className="w-full border rounded-md px-4 py-2" />
				</div>

				<div>
					<label className="block mb-1 font-medium">Phone Number</label>
					<input type="tel" name="phone" value={form.phone} onChange={handleChange} required className="w-full border rounded-md px-4 py-2" />
				</div>

				<div>
					<label className="block mb-1 font-medium">Address</label>
					<textarea name="address" value={form.address} onChange={handleChange} required rows={3} className="w-full border rounded-md px-4 py-2" />
				</div>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
					<div>
						<label className="block mb-1 font-medium">City</label>
						<input type="text" name="city" value={form.city} onChange={handleChange} required className="w-full border rounded-md px-4 py-2" />
					</div>
					<div>
						<label className="block mb-1 font-medium">State</label>
						<input type="text" name="state" value={form.state} onChange={handleChange} required className="w-full border rounded-md px-4 py-2" />
					</div>
					<div>
						<label className="block mb-1 font-medium">ZIP Code</label>
						<input type="text" name="zip" value={form.zip} onChange={handleChange} required className="w-full border rounded-md px-4 py-2" />
					</div>
				</div>

				<button type="submit" disabled={submitting} className="mt-4 px-6 py-3 bg-black text-white rounded-md hover:bg-gray-800 transition">
					{submitting ? "Placing Order..." : "Place Order"}
				</button>
			</form>
		</div>
	);
};

export default CheckoutPage;
