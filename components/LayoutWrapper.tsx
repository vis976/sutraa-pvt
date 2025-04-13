"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import { auth } from "@/firebase/config";
import { useAuthState } from "react-firebase-hooks/auth";

const LayoutWrapper = ({ children }: { children: React.ReactNode }) => {
	const pathname = usePathname();
	const isAdmin = pathname.startsWith("/admin");
	const [user] = useAuthState(auth);

	console.log({ user });

	return (
		<>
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
				{!isAdmin && (
					<div className="fixed w-full top-0 z-20">
						<Header />
					</div>
				)}

				<div className={isAdmin ? "" : "mt-28"}>
					{children}
					{!isAdmin && <Footer />}
				</div>
			</div>
		</>
	);
};

export default LayoutWrapper;
