import AdminTablePage from "@/components/admin/AdminTablePage";
import { products } from "@/data/dashboard";

export const metadata = { title: "Products - Admin" };

export default function AdminProductsPage() {
  return (
    <AdminTablePage
      title="Products"
      icon="product"
      addLabel="Add Product"
      columns={[
        { key: "id", label: "ID" },
        { key: "name", label: "Product Name" },
        { key: "category", label: "Category" },
        { key: "price", label: "Price" },
        { key: "stock", label: "Stock" },
        { key: "status", label: "Status", type: "badge" },
      ]}
      data={products as unknown as Record<string, string>[]}
    />
  );
}
