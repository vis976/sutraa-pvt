"use client";
import { useState } from "react";
import { RxCross2 } from "react-icons/rx";

const Modal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
	const [activeTab, setActiveTab] = useState<"login" | "signup">("login");

	if (!isOpen) return null;

	return (
		<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
			<div className="bg-white p-8 w-full max-w-md relative">
				<button onClick={onClose} className="absolute top-4 p-1 cursor-pointer right-4 text-gray-500 text-xl hover:text-black">
					<RxCross2 size={24} />
				</button>
				<div className="flex justify-center mb-6 space-x-4">
					<button
						className={`cursor-pointer text-lg pb-1 transition-all ${activeTab === "login" ? "font-semibold border-b-2 border-black" : "text-gray-500"}`}
						onClick={() => setActiveTab("login")}
					>
						Login
					</button>
					<button
						className={`cursor-pointer text-lg pb-1 transition-all ${activeTab === "signup" ? "font-semibold border-b-2 border-black" : "text-gray-500"}`}
						onClick={() => setActiveTab("signup")}
					>
						Sign Up
					</button>
				</div>

				{activeTab === "login" ? (
					<form className="space-y-4">
						<input type="email" placeholder="Email" className="w-full border px-4 py-2" />
						<input type="password" placeholder="Password" className="w-full border px-4 py-2" />
						<button className="w-full bg-black text-white py-2 hover:opacity-90">Login</button>
					</form>
				) : (
					<form className="space-y-4">
						<input type="text" placeholder="First Name" className="w-full border px-4 py-2" />
						<input type="text" placeholder="Last Name" className="w-full border px-4 py-2" />
						<input type="email" placeholder="Email" className="w-full border px-4 py-2" />
						<input type="password" placeholder="Password" className="w-full border px-4 py-2" />
						<button className="w-full bg-black text-white py-2 hover:opacity-90">Sign Up</button>
					</form>
				)}
			</div>
		</div>
	);
};

export default Modal;
