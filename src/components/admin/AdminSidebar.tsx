"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/Icon";
import { dashboardMenu } from "@/data/dashboard";

export default function AdminSidebar() {
    const pathname = usePathname();
    const [collapsed, setCollapsed] = useState(false);

    return (
        <aside className={`fixed left-0 top-0 bottom-0 bg-slate-900 text-white z-40 transition-all duration-300 ${collapsed ? "w-20" : "w-64"}`}>
            {/* Logo */}
            <div className="h-20 flex items-center justify-between px-4 border-b border-slate-800">
                <Link href="/admin" className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                        <Icon name="wave" size={22} className="text-white" />
                    </div>
                    {!collapsed && (
                        <div>
                            <div className="font-bold text-sm">AQUATIC Admin</div>
                            <div className="text-[10px] text-slate-400">Dashboard</div>
                        </div>
                    )}
                </Link>
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
                >
                    <Icon name="menu" size={18} />
                </button>
            </div>

            {/* Menu */}
            <nav className="py-4 overflow-y-auto h-[calc(100vh-5rem)]">
                <div className="px-4 mb-2">
                    {!collapsed && <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold px-2">Main Menu</p>}
                </div>
                <div className="space-y-1 px-2">
                    {dashboardMenu.map((item) => {
                        const active = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all group relative ${active
                                        ? "bg-gradient-to-r from-sky-600 to-cyan-600 text-white"
                                        : "text-slate-400 hover:text-white hover:bg-slate-800"
                                    }`}
                                title={collapsed ? item.label : ""}
                            >
                                <Icon name={item.icon} size={18} className="flex-shrink-0" />
                                {!collapsed && <span className="font-medium">{item.label}</span>}
                                {active && !collapsed && (
                                    <span className="absolute right-2 w-1.5 h-1.5 rounded-full bg-white" />
                                )}
                            </Link>
                        );
                    })}
                </div>

                {/* Back to site */}
                <div className="mt-6 px-2 pt-4 border-t border-slate-800">
                    <Link
                        href="/"
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
                        title={collapsed ? "Back to Website" : ""}
                    >
                        <Icon name="logout" size={18} className="flex-shrink-0" />
                        {!collapsed && <span className="font-medium">Back to Website</span>}
                    </Link>
                </div>
            </nav>
        </aside>
    );
}
