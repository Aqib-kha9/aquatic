import AdminTablePage from "@/components/admin/AdminTablePage";
import { recentOrders } from "@/data/dashboard";

export const metadata = { title: "Orders - Admin" };

export default function AdminOrdersPage() {
    return (
        <AdminTablePage
            title="Orders"
            icon="order"
            addLabel="Add Order"
            columns={[
                { key: "id", label: "Order ID" },
                { key: "customer", label: "Customer" },
                { key: "product", label: "Product" },
                { key: "amount", label: "Amount" },
                { key: "date", label: "Date" },
                { key: "status", label: "Status", type: "badge" },
            ]}
            data={recentOrders as unknown as Record<string, string>[]}
        />
    );
}
