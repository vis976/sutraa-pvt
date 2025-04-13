import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LayoutWrapper from "@/components/LayoutWrapper"; // we'll create this next
import { ToastContainer } from "react-toastify";
import { CartProvider } from "@/context/CartContext";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Varnika",
	description: "A handmade clothing store",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<body className={`${geistSans.variable} ${geistMono.variable} antialiased relative`}>
				<CartProvider>
					<LayoutWrapper>{children}</LayoutWrapper>
				</CartProvider>
				<ToastContainer />
			</body>
		</html>
	);
}
