import AdminTablePage from "@/components/admin/AdminTablePage";
import { trainings } from "@/data/dashboard";

export const metadata = { title: "Trainings - Admin" };

export default function AdminTrainingsPage() {
    return (
        <AdminTablePage
            title="Trainings"
            icon="training"
            addLabel="Add Training"
            columns={[
                { key: "id", label: "ID" },
                { key: "title", label: "Training Title" },
                { key: "duration", label: "Duration" },
                { key: "enrolled", label: "Enrolled" },
                { key: "status", label: "Status", type: "badge" },
            ]}
            data={trainings as unknown as Record<string, string>[]}
        />
    );
}
