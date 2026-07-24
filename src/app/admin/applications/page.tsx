import AdminTablePage from "@/components/admin/AdminTablePage";
import { recentApplications } from "@/data/dashboard";

export const metadata = { title: "Applications - Admin" };

export default function AdminApplicationsPage() {
    return (
        <AdminTablePage
            title="Applications"
            icon="application"
            addLabel="Add Application"
            columns={[
                { key: "id", label: "App ID" },
                { key: "name", label: "Applicant" },
                { key: "role", label: "Role Applied" },
                { key: "date", label: "Date" },
                { key: "status", label: "Status", type: "badge" },
            ]}
            data={recentApplications as unknown as Record<string, string>[]}
        />
    );
}
