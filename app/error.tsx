"use client";
import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
	useEffect(() => {
		console.error("Runtime error:", error);
	}, [error]);

	return (
		<div className="min-h-screen flex flex-col justify-center items-center bg-red-100 text-center px-6">
			<h1 className="text-3xl font-bold text-red-700 mb-4">Something went wrong</h1>
			<p className="mb-6 text-gray-700">{error.message}</p>
			<button onClick={() => reset()} className="px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition">
				Try again
			</button>
		</div>
	);
}
