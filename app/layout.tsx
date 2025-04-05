import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";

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

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={`${geistSans.variable} ${geistMono.variable} antialiased relative`}>
				{/* Watermark background image */}
				<div className="fixed inset-0 z-0 pointer-events-none">
					<Image
						src="https://storage.googleapis.com/my-shop-cloth.appspot.com/logos/WhatsApp%20Image%202025-04-05%20at%2014.24.49.jpeg"
						alt="Watermark"
						fill
						className="object-cover opacity-5"
						style={{ objectPosition: "bottom" }}
					/>
				</div>

				{/* Main site content */}
				<div className="relative z-10">
					<div className="fixed w-full top-0 z-20">
						<Header />
					</div>
					<div className="mt-28">
						{children}
						<Footer />
					</div>
				</div>
			</body>
		</html>
	);
}
