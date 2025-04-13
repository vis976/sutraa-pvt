"use client";

import { usePathname, useRouter } from "next/navigation";
import Modal from "./Modal";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAuthState } from "react-firebase-hooks/auth";
import { signOut } from "firebase/auth";
import { auth } from "@/firebase/config";
import CartDropdown from "./CartDropdown";

const Header = () => {
	const [showModal, setShowModal] = useState(false);
	const [menuOpen, setMenuOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const [dropdownOpen, setDropdownOpen] = useState(false);
	const dropdownRef = useRef(null);
	const router = useRouter();
	const [user] = useAuthState(auth);
	const pathname = usePathname();

	useEffect(() => {
		const handleScroll = () => setScrolled(window.scrollY > 10);
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (dropdownRef.current && !(dropdownRef.current as HTMLElement).contains(event.target as Node)) {
				setDropdownOpen(false);
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	const navItems = [
		{ label: "Home", path: "/" },
		{ label: "About Us", path: "/about" },
		{ label: "Contact Us", path: "/contact" },
	];

	console.log({ user });

	return (
		<>
			<header className={`px-6 md:px-24 py-3 flex justify-between items-center transition-all duration-300 ${scrolled ? "bg-white shadow-md backdrop-blur-md" : "bg-transparent"}`}>
				<div className="flex items-center cursor-pointer" onClick={() => router.push("/")}>
					<Image src="https://storage.googleapis.com/my-shop-cloth.appspot.com/logos/finalpng.png" alt="Logo" width={160} height={80} />
				</div>

				{/* Desktop Nav */}
				<nav className="hidden md:flex">
					<ul className="flex space-x-8 text-md uppercase">
						{navItems.map(({ label, path }) => {
							const isActive = pathname === path;
							return (
								<li key={label} className="relative">
									<Link
										href={path}
										className={`relative transition-all duration-300 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:bg-black after:transition-all after:duration-300
											${isActive ? "font-semibold after:w-full" : "hover:font-semibold after:w-0 hover:after:w-full"}`}
									>
										{label}
									</Link>
								</li>
							);
						})}
					</ul>
				</nav>

				{/* Action Buttons */}

				{/* Hamburger Button */}

				<div className="md:hidden flex items-center gap-4">
					<CartDropdown />
					<button onClick={() => setMenuOpen(true)} className="md:hidden ml-auto" aria-label="Open Menu">
						<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-8 h-8">
							<path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
						</svg>
					</button>
				</div>

				<div className="hidden md:flex items-center space-x-6 relative" ref={dropdownRef}>
					<CartDropdown />
					{/* Conditional Login/User */}
					{user ? (
						<div className="relative">
							<button
								onClick={() => setDropdownOpen((prev) => !prev)}
								className={`flex items-center justify-center cursor-pointer hover:border rounded-full h-10 w-10 ${dropdownOpen ? "border" : ""}`}
							>
								<Image src={user.photoURL || "https://avatar.iran.liara.run/public"} alt="Profile" width={36} height={36} className="rounded-full" />
							</button>
							{dropdownOpen && (
								<div className="absolute right-0 mt-2 w-40 bg-white shadow-md border rounded z-50">
									<Link href="/account" className="block px-4 py-2 hover:bg-gray-100">
										Account
									</Link>
									<Link href="/orders" className="block px-4 py-2 hover:bg-gray-100">
										Orders
									</Link>
									<Link href="/support" className="block px-4 py-2 hover:bg-gray-100">
										Support
									</Link>
									<button onClick={() => signOut(auth)} className="w-full text-left px-4 py-2 hover:bg-gray-100">
										Logout
									</button>
								</div>
							)}
						</div>
					) : (
						<button className="px-6 py-2 border-2 cursor-pointer border-black hover:bg-black hover:text-white transition-all duration-300" onClick={() => setShowModal(true)}>
							LOGIN
						</button>
					)}
				</div>

				{/* Mobile Menu - unchanged */}
				<div className={`fixed top-0 right-0 h-full w-3/4 max-w-sm z-40 transform transition-transform duration-300 ease-in-out md:hidden ${menuOpen ? "translate-x-0" : "translate-x-full"}`}>
					{/* Background Image Layer with reduced opacity */}
					<div
						className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50 z-0"
						style={{
							backgroundImage: `url("https://storage.googleapis.com/my-shop-cloth.appspot.com/logos/WhatsApp%20Image%202025-04-05%20at%2014.24.49.jpeg")`,
						}}
					/>

					{/* Foreground content */}
					<div className="relative z-10 flex flex-col items-start bg-white/80 px-6 py-6 space-y-4 h-full">
						{/* Close button */}
						<button className="self-end mb-4" onClick={() => setMenuOpen(false)}>
							<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="black" className="w-6 h-6">
								<path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
							</svg>
						</button>

						{/* Nav links */}
						{navItems.map(({ label, path }) => {
							const isActive = pathname === path;
							return (
								<Link key={label} href={path} className={`uppercase text-md w-full ${isActive ? "font-semibold" : "hover:font-semibold"}`} onClick={() => setMenuOpen(false)}>
									{label}
								</Link>
							);
						})}

						<hr className="w-full border-t border-black" />

						{/* Login button */}
						{user ? (
							<>
								<Link href="/account" className={`uppercase text-md w-full hover:font-semibold`}>
									Account
								</Link>
								<Link href="/orders" className={`uppercase text-md w-full hover:font-semibold`}>
									Orders
								</Link>
								<Link href="/support" className={`uppercase text-md w-full hover:font-semibold`}>
									Support
								</Link>
								<button
									onClick={() => signOut(auth)}
									className="mt-4 px-6 py-2 border-2 cursor-pointer border-black hover:bg-black hover:text-white transition-all duration-300 w-full"
								>
									Logout
								</button>
							</>
						) : (
							<button
								className="mt-4 px-6 py-2 border-2 cursor-pointer border-black hover:bg-black hover:text-white transition-all duration-300 w-full"
								onClick={() => {
									setMenuOpen(false);
									setShowModal(true);
								}}
							>
								LOGIN
							</button>
						)}
					</div>
				</div>
			</header>
			{menuOpen && <div className="fixed inset-0 bg-black/40 z-30 md:hidden" onClick={() => setMenuOpen(false)} />}
			<Modal isOpen={showModal} onClose={() => setShowModal(false)} />
		</>
	);
};

export default Header;
