import AdminTablePage from "@/components/admin/AdminTablePage";
import { trainers } from "@/data/dashboard";

export const metadata = { title: "Trainers - Admin" };

export default function AdminTrainersPage() {
    return (
        <AdminTablePage
            title="Trainers"
            icon="trainer"
            addLabel="Add Trainer"
            columns={[
                { key: "id", label: "ID" },
                { key: "name", label: "Trainer Name" },
                { key: "specialization", label: "Specialization" },
                { key: "experience", label: "Experience" },
                { key: "rating", label: "Rating" },
            ]}
            data={trainers as unknown as Record<string, string>[]}
        />
    );
}
