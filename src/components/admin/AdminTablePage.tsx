import AdminTopbar from "@/components/admin/AdminTopbar";
import { Icon } from "@/components/Icon";

interface Column {
    key: string;
    label: string;
    type?: "text" | "badge" | "action";
}

interface AdminTablePageProps {
    title: string;
    columns: Column[];
    data: Record<string, string>[];
    addLabel: string;
    icon: string;
}

const statusColors: Record<string, string> = {
    Active: "bg-emerald-100 text-emerald-700",
    Completed: "bg-emerald-100 text-emerald-700",
    Pending: "bg-amber-100 text-amber-700",
    Processing: "bg-sky-100 text-sky-700",
    Reviewed: "bg-violet-100 text-violet-700",
    Shortlisted: "bg-emerald-100 text-emerald-700",
    Inactive: "bg-slate-100 text-slate-600",
};

export default function AdminTablePage({ title, columns, data, addLabel, icon }: AdminTablePageProps) {
    return (
        <>
            <AdminTopbar title={title} />
            <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-lg font-bold text-slate-800">{title} Management</h2>
                        <p className="text-sm text-slate-500">Manage and monitor all {title.toLowerCase()}</p>
                    </div>
                    <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 text-white text-sm font-semibold shadow-lg hover:shadow-xl transition-all">
                        <Icon name="plus" size={18} />
                        {addLabel}
                    </button>
                </div>

                {/* Stats summary */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
                        <div className="flex items-center gap-2 mb-1">
                            <Icon name={icon} size={16} className="text-sky-600" />
                            <span className="text-xs text-slate-500">Total</span>
                        </div>
                        <div className="text-2xl font-bold text-slate-800">{data.length}</div>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
                        <div className="flex items-center gap-2 mb-1">
                            <Icon name="check" size={16} className="text-emerald-600" />
                            <span className="text-xs text-slate-500">Active</span>
                        </div>
                        <div className="text-2xl font-bold text-slate-800">{data.filter((d) => d.status === "Active" || d.status === "Completed").length}</div>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
                        <div className="flex items-center gap-2 mb-1">
                            <Icon name="clock" size={16} className="text-amber-600" />
                            <span className="text-xs text-slate-500">Pending</span>
                        </div>
                        <div className="text-2xl font-bold text-slate-800">{data.filter((d) => d.status === "Pending").length}</div>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
                        <div className="flex items-center gap-2 mb-1">
                            <Icon name="chart" size={16} className="text-violet-600" />
                            <span className="text-xs text-slate-500">This Month</span>
                        </div>
                        <div className="text-2xl font-bold text-slate-800">{Math.floor(data.length / 2)}</div>
                    </div>
                </div>

                {/* Table */}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-100">
                                    {columns.map((col) => (
                                        <th key={col.key} className="text-left px-5 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                                            {col.label}
                                        </th>
                                    ))}
                                    <th className="text-right px-5 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {data.map((row, i) => (
                                    <tr key={i} className="hover:bg-slate-50 transition-colors">
                                        {columns.map((col) => (
                                            <td key={col.key} className="px-5 py-4 text-sm text-slate-700">
                                                {col.type === "badge" ? (
                                                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusColors[row[col.key]] || "bg-slate-100 text-slate-600"}`}>
                                                        {row[col.key]}
                                                    </span>
                                                ) : (
                                                    row[col.key]
                                                )}
                                            </td>
                                        ))}
                                        <td className="px-5 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button className="p-1.5 rounded-lg text-slate-400 hover:text-sky-600 hover:bg-sky-50 transition-colors">
                                                    <Icon name="eye" size={16} />
                                                </button>
                                                <button className="p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition-colors">
                                                    <Icon name="edit" size={16} />
                                                </button>
                                                <button className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors">
                                                    <Icon name="trash" size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="px-5 py-4 border-t border-slate-100 flex items-center justify-between">
                        <p className="text-xs text-slate-500">Showing 1-{data.length} of {data.length} entries</p>
                        <div className="flex items-center gap-1">
                            <button className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 hover:bg-slate-100 transition-colors">Previous</button>
                            <button className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-sky-600 to-cyan-600">1</button>
                            <button className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 hover:bg-slate-100 transition-colors">Next</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
