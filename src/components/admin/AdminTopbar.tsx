"use client";

import Link from "next/link";
import { Icon } from "@/components/Icon";

export default function AdminTopbar({ title }: { title: string }) {
    return (
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 h-20 flex items-center justify-between px-6">
            <div>
                <h1 className="text-xl font-bold text-slate-800">{title}</h1>
                <p className="text-xs text-slate-500">Welcome back, Antonio Olson</p>
            </div>

            <div className="flex items-center gap-4">
                {/* Search */}
                <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 w-64">
                    <Icon name="search" size={16} className="text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="bg-transparent text-sm outline-none flex-1 text-slate-600"
                    />
                </div>

                {/* Notifications */}
                <button className="relative p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors">
                    <Icon name="bell" size={20} className="text-slate-600" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
                </button>

                {/* Profile */}
                <Link href="/admin" className="flex items-center gap-3 group">
                    <div className="text-right hidden md:block">
                        <div className="text-sm font-semibold text-slate-800">Antonio Olson</div>
                        <div className="text-xs text-slate-500">Administrator</div>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-600 flex items-center justify-center text-white font-bold shadow-lg group-hover:scale-110 transition-transform">
                        AO
                    </div>
                </Link>
            </div>
        </header>
    );
}
