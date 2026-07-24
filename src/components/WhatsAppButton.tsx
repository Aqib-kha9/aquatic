"use client";

import { Icon } from "./Icon";
import { company } from "@/data/company";

export default function WhatsAppButton() {
    const message = encodeURIComponent("Hello AQUATIC Nature! I would like to know more about your services.");
    const href = `https://wa.me/${company.whatsapp}?text=${message}`;

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 group"
            aria-label="Chat on WhatsApp"
        >
            <span className="absolute inset-0 rounded-full bg-green-500 animate-pulse-ring" />
            <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 shadow-2xl transition-all hover:scale-110">
                <Icon name="whatsapp" size={30} className="text-white" />
            </span>
            <span className="absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap bg-slate-900 text-white text-sm px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                Chat with us!
            </span>
        </a>
    );
}
