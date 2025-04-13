"use client";

import { useEffect, useState } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore/lite";
import { auth, db } from "@/firebase/config";

export default function AdminLoginPage() {
	const [user, loading] = useAuthState(auth);
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");
	const [loggingIn, setLoggingIn] = useState(false);
	const router = useRouter();

	useEffect(() => {
		const checkAdminRole = async () => {
			if (user) {
				const docRef = doc(db, "admins", user.uid);
				const docSnap = await getDoc(docRef);

				if (docSnap.exists() && docSnap.data().role === "admin") {
					router.replace("/admin/dashboard");
				} else {
					setError("You are not authorized as admin");
				}
			}
		};

		checkAdminRole();
	}, [user, router]);

	console.log({ user, router });

	const handleLogin = async (e: React.FormEvent) => {
		e.preventDefault();
		setError("");
		setLoggingIn(true);

		try {
			const result = await signInWithEmailAndPassword(auth, email, password);
			const docRef = doc(db, "admins", result.user.uid);
			const docSnap = await getDoc(docRef);

			if (docSnap.exists() && docSnap.data().role === "admin") {
				router.replace("/admin/dashboard");
			} else {
				setError("You are not authorized as admin");
			}
		} catch (err) {
			setError("Login failed");
			console.log(err);
		} finally {
			setLoggingIn(false);
		}
	};

	if (loading || loggingIn) return <p className="text-center mt-20">Loading...</p>;

	return (
		<div className="min-h-screen flex items-center justify-center px-4">
			<form onSubmit={handleLogin} className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm">
				<h2 className="text-2xl font-bold mb-4">Admin Login</h2>
				{error && <p className="text-red-500 text-sm mb-4">{error}</p>}
				<input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full border border-gray-300 px-4 py-2 rounded mb-3" />
				<input
					type="password"
					placeholder="Password"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					required
					className="w-full border border-gray-300 px-4 py-2 rounded mb-4"
				/>
				<button type="submit" className="w-full cursor-pointer bg-black text-white py-2 rounded hover:bg-gray-800">
					Log In
				</button>
			</form>
		</div>
	);
}
