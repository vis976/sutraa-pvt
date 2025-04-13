"use client";

import { useEffect, useState } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { useRouter, usePathname } from "next/navigation";
import { doc, getDoc } from "firebase/firestore/lite";
import { auth, db } from "@/firebase/config";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
	const [user, loading] = useAuthState(auth);
	const [authorized, setAuthorized] = useState<boolean | null>(null);
	const router = useRouter();
	const pathname = usePathname();

	const isLoginPage = pathname === "/admin/login";

	useEffect(() => {
		if (!loading && !user && !isLoginPage) {
			router.replace("/admin/login");
			return;
		}

		const checkAdminRole = async () => {
			if (user) {
				try {
					const adminDocRef = doc(db, "admins", user.uid);
					const adminDoc = await getDoc(adminDocRef);

					if (adminDoc.exists() && adminDoc.data()?.role === "admin") {
						setAuthorized(true);
					} else {
						setAuthorized(false);
					}
				} catch (err) {
					console.error("Failed to fetch admin role:", err);
					setAuthorized(false);
				}
			}
		};

		if (!isLoginPage) {
			checkAdminRole();
		}
	}, [user, loading, pathname, router, isLoginPage]);

	useEffect(() => {
		// if (authorized === false && user && !isLoginPage) {
		// 	logoutUser();
		// }
	}, [authorized, user, isLoginPage]);

	if (loading && !isLoginPage) {
		return <div className="p-10 text-center text-gray-600">Loading admin panel...</div>;
	}

	if (isLoginPage) {
		return <>{children}</>;
	}

	return authorized ? <>{children}</> : null;
}
