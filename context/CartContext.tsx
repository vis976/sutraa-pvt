"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

type CartItem = {
	id: string;
	name: string;
	price: number;
	quantity: number;
	image?: string;
};

type CartContextType = {
	cart: CartItem[];
	addToCart: (item: CartItem) => void;
	removeFromCart: (id: string) => void;
	clearCart: () => void;
	updateQuantity: (id: string, quantity: number) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
	const context = useContext(CartContext);
	if (!context) throw new Error("useCart must be used within CartProvider");
	return context;
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
	const [cart, setCart] = useState<CartItem[]>([]);

	const addToCart = (item: CartItem) => {
		setCart((prev) => {
			const exists = prev.find((i) => i.id === item.id);
			if (exists) {
				return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i));
			}
			return [...prev, item];
		});
	};

	const removeFromCart = (id: string) => {
		setCart((prev) => prev.filter((item) => item.id !== id));
	};

	const updateQuantity = (id: string, quantity: number) => {
		setCart((prev) => prev.map((item) => (item.id === id ? { ...item, quantity } : item)));
	};

	const clearCart = () => setCart([]);

	return <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, updateQuantity }}>{children}</CartContext.Provider>;
};
