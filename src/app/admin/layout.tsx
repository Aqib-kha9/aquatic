import type { Metadata } from "next";
import AdminSidebar from "@/components/admin/AdminSidebar";

export const metadata: Metadata = {
    title: "Admin Dashboard",
    description: "AQUATIC Nature Admin Dashboard - Manage products, trainings, orders, applications, and more.",
};

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-slate-50">
            <AdminSidebar />
            <div className="lg:ml-64">
                {children}
            </div>
        </div>
    );
}
