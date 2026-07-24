import AdminTopbar from "@/components/admin/AdminTopbar";
import { Icon } from "@/components/Icon";
import { dashboardStats, recentOrders, recentApplications } from "@/data/dashboard";

const statusColors: Record<string, string> = {
    Completed: "bg-emerald-100 text-emerald-700",
    Pending: "bg-amber-100 text-amber-700",
    Processing: "bg-sky-100 text-sky-700",
    Reviewed: "bg-violet-100 text-violet-700",
    Shortlisted: "bg-emerald-100 text-emerald-700",
};

const statCards = [
    { label: "Order Value", value: dashboardStats.orderValue, sub: "+ ₹ 0", icon: "rupee", color: "from-sky-500 to-blue-600", trend: "+12%" },
    { label: "Products", value: dashboardStats.products, sub: "products listed on site", icon: "product", color: "from-emerald-500 to-teal-600", trend: "+5%" },
    { label: "Trainings", value: dashboardStats.trainings, sub: "trainings listed on site", icon: "training", color: "from-violet-500 to-purple-600", trend: "+8%" },
    { label: "Orders", value: dashboardStats.orders, sub: "orders received on site", icon: "order", color: "from-amber-500 to-orange-600", trend: "+23%" },
    { label: "Applications", value: dashboardStats.applications, sub: "applications received on site", icon: "application", color: "from-rose-500 to-red-600", trend: "+15%" },
];

export default function AdminDashboard() {
    return (
        <>
            <AdminTopbar title="Dashboard" />

            <div className="p-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
                    {statCards.map((stat) => (
                        <div key={stat.label} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm card-hover">
                            <div className="flex items-start justify-between mb-3">
                                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                                    <Icon name={stat.icon} size={22} className="text-white" />
                                </div>
                                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                                    {stat.trend}
                                </span>
                            </div>
                            <div className="text-2xl font-bold text-slate-800">{stat.value}</div>
                            <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
                            <div className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</div>
                        </div>
                    ))}
                </div>

                {/* Home Page Management */}
                <div className="grid lg:grid-cols-2 gap-6 mb-8">
                    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-between mb-5">
                            <div>
                                <h3 className="font-bold text-slate-800">HOME PAGE</h3>
                                <p className="text-xs text-slate-500">Manage</p>
                            </div>
                            <button className="px-3 py-1.5 rounded-lg bg-sky-50 text-sky-700 text-xs font-semibold hover:bg-sky-100 transition-colors">
                                Edit
                            </button>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gradient-to-br from-sky-50 to-cyan-50 rounded-xl p-4 border border-sky-100">
                                <div className="flex items-center gap-2 mb-2">
                                    <Icon name="product" size={18} className="text-sky-600" />
                                    <span className="text-xs font-semibold text-slate-600">PRODUCTS</span>
                                </div>
                                <div className="text-2xl font-bold text-slate-800">{dashboardStats.homeProducts}</div>
                                <div className="text-[10px] text-slate-500">products displayed on home page</div>
                            </div>
                            <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-4 border border-violet-100">
                                <div className="flex items-center gap-2 mb-2">
                                    <Icon name="training" size={18} className="text-violet-600" />
                                    <span className="text-xs font-semibold text-slate-600">TRAININGS</span>
                                </div>
                                <div className="text-2xl font-bold text-slate-800">{dashboardStats.homeTrainings}</div>
                                <div className="text-[10px] text-slate-500">trainings displayed on home page</div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                        <h3 className="font-bold text-slate-800 mb-5">Quick Actions</h3>
                        <div className="grid grid-cols-3 gap-3">
                            {[
                                { label: "Add Product", icon: "product", color: "from-emerald-500 to-teal-600" },
                                { label: "Add Training", icon: "training", color: "from-violet-500 to-purple-600" },
                                { label: "Add Event", icon: "event", color: "from-amber-500 to-orange-600" },
                                { label: "Add Job", icon: "job", color: "from-sky-500 to-blue-600" },
                                { label: "Add Gallery", icon: "gallery", color: "from-rose-500 to-red-600" },
                                { label: "Settings", icon: "settings", color: "from-slate-500 to-slate-700" },
                            ].map((action) => (
                                <button key={action.label} className="group flex flex-col items-center gap-2 p-4 rounded-xl border border-slate-100 hover:border-sky-200 hover:bg-sky-50/50 transition-all">
                                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                                        <Icon name={action.icon} size={18} className="text-white" />
                                    </div>
                                    <span className="text-[10px] font-medium text-slate-600 text-center">{action.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Recent Orders & Applications */}
                <div className="grid lg:grid-cols-2 gap-6">
                    {/* Recent Orders */}
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                            <h3 className="font-bold text-slate-800">Recent Orders</h3>
                            <a href="/admin/orders" className="text-xs font-semibold text-sky-600 hover:text-sky-700">View All</a>
                        </div>
                        <div className="divide-y divide-slate-50">
                            {recentOrders.map((order) => (
                                <div key={order.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sky-500 to-cyan-600 flex items-center justify-center">
                                            <Icon name="order" size={18} className="text-white" />
                                        </div>
                                        <div>
                                            <div className="text-sm font-semibold text-slate-800">{order.customer}</div>
                                            <div className="text-xs text-slate-500">{order.product}</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-sm font-bold text-slate-800">{order.amount}</div>
                                        <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusColors[order.status]}`}>
                                            {order.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recent Applications */}
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                            <h3 className="font-bold text-slate-800">Recent Applications</h3>
                            <a href="/admin/applications" className="text-xs font-semibold text-sky-600 hover:text-sky-700">View All</a>
                        </div>
                        <div className="divide-y divide-slate-50">
                            {recentApplications.map((app) => (
                                <div key={app.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                                            <Icon name="application" size={18} className="text-white" />
                                        </div>
                                        <div>
                                            <div className="text-sm font-semibold text-slate-800">{app.name}</div>
                                            <div className="text-xs text-slate-500">{app.role}</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xs text-slate-400">{app.date}</div>
                                        <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusColors[app.status]}`}>
                                            {app.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
