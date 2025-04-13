import React, { useRef, useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useRouter } from "next/navigation";

const CartDropdown = () => {
	const { cart } = useCart();
	const [open, setOpen] = useState(false);
	const router = useRouter();
	const dropdownRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const handleClickOutside = (e: MouseEvent) => {
			if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
				setOpen(false);
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

	const clickHandler = () => {
		setOpen(false);
		router.push("/cart");
	};

	return (
		<div className="relative" ref={dropdownRef}>
			<button onClick={() => setOpen((prev) => !prev)} className="group flex justify-center items-center relative cursor-pointer rounded-md transition">
				<span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-semibold leading-none">{totalItems}</span>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					fill="none"
					stroke="black"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
					className="w-8 h-8 transition-all duration-300 group-hover:fill-black"
				>
					<rect x="6" y="7" width="16" height="14" rx="2" ry="2" />
					<path d="M9 7V5a3 2 0 1 1 10 0v2" />
				</svg>
			</button>

			{open && (
				<div className="absolute right-0 mt-2 w-64 bg-white border border-black shadow-md z-50 p-4 rounded">
					<h3 className="font-semibold mb-2">Cart Preview</h3>
					{cart.length === 0 ? (
						<p className="text-sm text-gray-500">Your cart is empty.</p>
					) : (
						<ul className="text-sm max-h-48 overflow-auto space-y-2">
							{cart.map((item) => (
								<li key={item.id} className="flex justify-between">
									<span>
										{item.name} x{item.quantity}
									</span>
									<span>${item.price * item.quantity}</span>
								</li>
							))}
						</ul>
					)}
					<button className="mt-3 w-full px-4 py-2 bg-black text-white text-sm rounded hover:opacity-80" onClick={clickHandler}>
						Go to Cart
					</button>
				</div>
			)}
		</div>
	);
};

export default CartDropdown;
