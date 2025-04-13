"use client";
import { useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "@/firebase/config";

const Modal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
	const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [firstName, setFirstName] = useState("");
	const [lastName, setLastName] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	if (!isOpen) return null;

	const handleAuth = async (e: React.FormEvent) => {
		e.preventDefault();
		setError("");
		setLoading(true);

		try {
			if (activeTab === "login") {
				await signInWithEmailAndPassword(auth, email, password);
			} else {
				await createUserWithEmailAndPassword(auth, email, password);
				// optionally update profile with first/last name
			}
			onClose(); // close modal on success
		} catch (err) {
			setError("Something went wrong");
			console.log(err);
		} finally {
			setLoading(false);
		}
	};

	const handleGoogleSignIn = async () => {
		const provider = new GoogleAuthProvider();
		setLoading(true);
		setError("");
		try {
			await signInWithPopup(auth, provider);
			onClose();
		} catch (err) {
			setError("Something went wrong");
			console.log(err);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
			<div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 relative animate-fade-in">
				{/* Close button */}
				<button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-black transition" aria-label="Close">
					<RxCross2 size={24} />
				</button>

				{/* Tabs */}
				<div className="flex justify-center mb-6 space-x-6">
					<button
						className={`text-lg pb-1 transition-all border-b-2 ${activeTab === "login" ? "font-semibold border-black" : "border-transparent text-gray-500 hover:text-black"}`}
						onClick={() => setActiveTab("login")}
					>
						Login
					</button>
					<button
						className={`text-lg pb-1 transition-all border-b-2 ${activeTab === "signup" ? "font-semibold border-black" : "border-transparent text-gray-500 hover:text-black"}`}
						onClick={() => setActiveTab("signup")}
					>
						Sign Up
					</button>
				</div>

				{/* Form */}
				<form className="space-y-4" onSubmit={handleAuth}>
					{activeTab === "signup" && (
						<>
							<input
								type="text"
								placeholder="First Name"
								value={firstName}
								onChange={(e) => setFirstName(e.target.value)}
								className="w-full border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
							/>
							<input
								type="text"
								placeholder="Last Name"
								value={lastName}
								onChange={(e) => setLastName(e.target.value)}
								className="w-full border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
							/>
						</>
					)}

					<input
						type="email"
						placeholder="Email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						className="w-full border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
					/>
					<input
						type="password"
						placeholder="Password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						className="w-full border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
					/>

					{error && <p className="text-sm text-red-500">{error}</p>}

					<button type="submit" disabled={loading} className="w-full bg-black text-white py-2 rounded-md hover:opacity-90 transition disabled:opacity-60">
						{activeTab === "login" ? "Login" : "Sign Up"}
					</button>
				</form>

				{/* Divider */}
				<div className="flex items-center my-4">
					<hr className="flex-grow border-t border-gray-300" />
					<span className="mx-4 text-gray-500">or</span>
					<hr className="flex-grow border-t border-gray-300" />
				</div>

				{/* Google Sign In */}
				<button
					onClick={handleGoogleSignIn}
					disabled={loading}
					className="w-full border border-black py-2 rounded-md flex items-center justify-center gap-2 hover:bg-black hover:text-white transition disabled:opacity-60"
				>
					<svg className="w-5 h-5" viewBox="0 0 533.5 544.3" xmlns="http://www.w3.org/2000/svg">
						<path fill="#4285f4" d="M533.5 278.4c0-17.6-1.4-35.2-4.4-52.2H272.1v98.8h146.9c-6.4 34-25.3 62.7-54 81.9v67h87.3c51-47 81.2-116.3 81.2-195.5z" />
						<path
							fill="#34a853"
							d="M272.1 544.3c73.5 0 135.3-24.4 180.4-66.2l-87.3-67c-24.2 16.2-55 25.7-93.1 25.7-71.4 0-132-48.3-153.7-113.5h-89.8v70.9c45.1 89 137.9 150.1 243.5 150.1z"
						/>
						<path fill="#fbbc04" d="M118.4 323.3c-10.8-32.6-10.8-67.9 0-100.5v-70.9h-89.8c-38.7 76.9-38.7 165 0 241.8l89.8-70.4z" />
						<path
							fill="#ea4335"
							d="M272.1 214.3c39.6-.6 77.5 13.6 106.8 39.7l80.1-80.1c-48.5-45.1-111.8-70.4-186.9-70.2-105.6 0-198.4 61-243.5 150.1l89.8 70.9c21.6-65.2 82.3-113.5 153.7-113.5z"
						/>
					</svg>

					{activeTab === "login" ? "Login with Google" : "Sign Up with Google"}
				</button>
			</div>
		</div>
	);
};

export default Modal;
