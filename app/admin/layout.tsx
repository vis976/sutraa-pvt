import AdminLayout from "@/components/AdminLayout";

export default function AdminProtectedLayout({ children }: { children: React.ReactNode }) {
	return <AdminLayout>{children}</AdminLayout>;
}
