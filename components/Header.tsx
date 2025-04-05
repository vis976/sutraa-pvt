"use client";

import { usePathname } from "next/navigation";
import Modal from "./Modal";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { url } from "inspector";

const Header = () => {
	const [showModal, setShowModal] = useState(false);
	const [menuOpen, setMenuOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const pathname = usePathname();

	const navItems = [
		{ label: "Home", path: "/" },
		{ label: "About Us", path: "/about" },
		{ label: "Contact Us", path: "/contact" },
	];

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > 10);
		};

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	return (
		<>
			<header className={`px-6 md:px-24 py-3 flex justify-between items-center transition-all duration-300 ${scrolled ? "bg-white shadow-md backdrop-blur-md" : "bg-transparent"}`}>
				<div className="flex items-center">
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

				{/* Mobile Menu Button */}
				<div className="md:hidden">
					<button onClick={() => setMenuOpen(!menuOpen)} className="focus:outline-none">
						<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="black" className="w-8 h-8">
							{!menuOpen && <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
						</svg>
					</button>
				</div>

				{/* Actions */}
				<div className="hidden md:flex items-center space-x-6">
					<button className="group relative cursor-pointer rounded-md transition">
						<span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full w-3 h-3 flex items-center justify-center font-semibold leading-none" />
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
					<button className="px-6 py-2 border-2 cursor-pointer border-black hover:bg-black hover:text-white transition-all duration-300" onClick={() => setShowModal(true)}>
						LOGIN
					</button>
				</div>

				{/* Mobile Nav Menu - Always present but translated off-screen when closed */}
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
						<button
							className="mt-4 px-6 py-2 border-2 cursor-pointer border-black hover:bg-black hover:text-white transition-all duration-300 w-full"
							onClick={() => {
								setMenuOpen(false);
								setShowModal(true);
							}}
						>
							LOGIN
						</button>
					</div>
				</div>

				{/* Overlay for mobile menu - Always present but opacity-0 when menu is closed */}
				<div
					className={`fixed inset-0 bg-black/40 z-30 md:hidden transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
					onClick={() => setMenuOpen(false)}
				/>
			</header>

			<Modal isOpen={showModal} onClose={() => setShowModal(false)} />
		</>
	);
};

export default Header;
