"use client";

import Modal from "@/components/Modal";
import { useCart } from "@/context/CartContext";
import { auth } from "@/firebase/config";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useAuthState } from "react-firebase-hooks/auth";

const CartPage = () => {
	const [user] = useAuthState(auth);
	const router = useRouter();
	const [showModal, setShowModal] = useState(false);
	const { cart, removeFromCart, updateQuantity, clearCart } = useCart();

	const handleProceedToCheckout = () => {
		if (user) {
			router.push("/checkout");
		} else {
			setShowModal(true);
		}
	};

	const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

	return (
		<div className="px-6 md:px-12 py-12 max-w-5xl mx-auto">
			<h1 className="text-3xl font-bold mb-8 text-gray-900">Your Shopping Cart</h1>

			{cart.length === 0 ? (
				<div className="text-center py-20">
					<p className="text-gray-600 text-lg mb-6">Your cart is currently empty.</p>
					<Link href="/">
						<button className="px-6 py-2 bg-black text-white rounded hover:opacity-80 transition">Continue Shopping</button>
					</Link>
				</div>
			) : (
				<div className="space-y-6">
					{cart.map((item) => (
						<div key={item.id} className="flex items-center justify-between border-b pb-6 gap-4 flex-col sm:flex-row">
							<div className="flex items-center gap-4 w-full">
								<div className="w-24 h-24 relative border rounded overflow-hidden">{item.image && <Image src={item.image} alt={item.name} fill className="object-cover" />}</div>
								<div className="flex-1">
									<h2 className="font-semibold text-lg">{item.name}</h2>
									<p className="text-gray-600 text-sm mt-1">₹{item.price}</p>
									<div className="mt-2">
										<label className="text-sm text-gray-500 mr-2">Qty:</label>
										<input
											type="number"
											min={1}
											value={item.quantity}
											onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
											className="w-16 px-2 py-1 border rounded text-sm"
										/>
									</div>
								</div>
							</div>
							<div className="flex flex-col items-end gap-2">
								<p className="text-sm text-nowrap text-gray-500">Subtotal: ₹{item.price * item.quantity}</p>
								<button onClick={() => removeFromCart(item.id)} className="text-sm text-red-500 hover:underline">
									Remove
								</button>
							</div>
						</div>
					))}

					{/* Total + Actions */}
					<div className="flex flex-col md:flex-row justify-between items-center mt-10 border-t pt-6 gap-4">
						<div className="text-xl font-bold text-gray-900">Total: ₹{total}</div>
						<div className="flex gap-4">
							<button onClick={clearCart} className="px-4 py-2 border border-red-500 text-red-500 rounded hover:bg-red-50">
								Clear Cart
							</button>
							<button className="px-6 py-2 bg-black text-white rounded hover:opacity-90 transition" onClick={handleProceedToCheckout}>
								Proceed to Checkout
							</button>
						</div>
					</div>
				</div>
			)}
			<Modal isOpen={showModal} onClose={() => setShowModal(false)} />
		</div>
	);
};

export default CartPage;
