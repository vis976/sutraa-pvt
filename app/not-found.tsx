"use client";
import Link from "next/link";

export default function NotFound() {
	return (
		<div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 text-center px-6">
			<h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
			<p className="mb-6 text-gray-600">Sorry, we couldn&apos;t find the page you&apos;re looking for.</p>
			<Link href="/" className="px-6 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition">
				Go Home
			</Link>
		</div>
	);
}
