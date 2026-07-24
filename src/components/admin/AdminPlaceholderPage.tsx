import AdminTopbar from "@/components/admin/AdminTopbar";
import { Icon } from "@/components/Icon";

interface AdminPlaceholderPageProps {
    title: string;
    icon: string;
    description: string;
}

export default function AdminPlaceholderPage({ title, icon, description }: AdminPlaceholderPageProps) {
    return (
        <>
            <AdminTopbar title={title} />
            <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-lg font-bold text-slate-800">{title} Management</h2>
                        <p className="text-sm text-slate-500">{description}</p>
                    </div>
                    <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 text-white text-sm font-semibold shadow-lg hover:shadow-xl transition-all">
                        <Icon name="plus" size={18} />
                        Add New
                    </button>
                </div>

                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-16 text-center">
                    <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-sky-100 to-cyan-100 flex items-center justify-center mb-5">
                        <Icon name={icon} size={40} className="text-sky-600" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">{title} Module</h3>
                    <p className="text-slate-500 max-w-md mx-auto mb-6">
                        This module is part of the AQUATIC Nature admin dashboard. Full CRUD functionality will be available here to manage all {title.toLowerCase()} records.
                    </p>
                    <div className="flex items-center justify-center gap-3">
                        <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-50 text-sky-700 text-sm font-semibold hover:bg-sky-100 transition-colors">
                            <Icon name="plus" size={16} />
                            Create First Record
                        </button>
                        <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 text-slate-600 text-sm font-semibold hover:bg-slate-200 transition-colors">
                            <Icon name="settings" size={16} />
                            Configure
                        </button>
                    </div>

                    {/* Feature preview cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10 max-w-3xl mx-auto">
                        {["View Records", "Add & Edit", "Export Data"].map((feature, i) => (
                            <div key={feature} className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                                <div className="w-10 h-10 mx-auto rounded-lg bg-gradient-to-br from-sky-500 to-cyan-600 flex items-center justify-center mb-2">
                                    <Icon name={["eye", "edit", "chart"][i]} size={18} className="text-white" />
                                </div>
                                <p className="text-sm font-semibold text-slate-700">{feature}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}
