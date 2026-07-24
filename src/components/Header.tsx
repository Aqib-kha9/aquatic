"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./Icon";
import { navLinks, company } from "@/data/company";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
        if (isOpen) {
            document.body.style.overflow = "unset";
        }
    }, [pathname]);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
        if (!isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
    };

    return (
        <>
            {/* Transparent Floating Header overlaying the dark underwater Hero */}
            <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 w-full px-6 lg:px-12 py-5 ${
                scrolled 
                    ? "bg-white/80 backdrop-blur-xl border-b border-slate-200/40 shadow-md py-4" 
                    : "bg-transparent"
            }`}>
                <div className="max-w-7xl mx-auto flex items-center justify-between w-full">
                    
                    {/* Logo Section (Adapts on Scroll) */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="relative">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm group-hover:scale-105 transition-all duration-300 ${
                                scrolled 
                                    ? "bg-slate-900/10 border-slate-200/30" 
                                    : "bg-white/10 border border-white/20"
                            }`}>
                                <Icon name="wave" size={20} className={scrolled ? "text-sky-600" : "text-white"} />
                            </div>
                            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-550 border-2 border-white animate-pulse" />
                        </div>
                        <div>
                            <div className={`font-black text-sm tracking-tight leading-tight transition-colors duration-300 ${
                                scrolled ? "text-slate-900" : "text-white"
                            }`}>
                                AQUATIC <span className={scrolled ? "text-sky-600" : "text-cyan-400"}>Nature</span>
                            </div>
                            <div className="text-[8px] font-extrabold text-slate-400 tracking-widest uppercase">Pvt. Ltd.</div>
                        </div>
                    </Link>

                    {/* Navigation Links (Adapts on Scroll) */}
                    <div className="hidden lg:flex items-center gap-1.5">
                        {navLinks.map((link) => {
                            const active = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 relative ${
                                        active
                                            ? scrolled 
                                                ? "text-sky-600 bg-sky-50" 
                                                : "text-white bg-white/20"
                                            : scrolled 
                                                ? "text-slate-700 hover:text-sky-600 hover:bg-slate-100/50" 
                                                : "text-white/80 hover:text-white hover:bg-white/5"
                                    }`}
                                >
                                    {link.label}
                                    {active && (
                                        <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full ${
                                            scrolled ? "bg-sky-500" : "bg-cyan-400"
                                        }`} />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Blue Pill CTA Button */}
                    <div className="flex items-center gap-4">
                        <Link
                            href="/contact"
                            className="hidden md:inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-[11px] uppercase tracking-wider shadow-lg shadow-sky-500/20 hover:scale-105 active:scale-100 transition-all duration-300"
                        >
                            Get in Touch
                            <Icon name="arrowRight" size={13} />
                        </Link>
                        
                        <button
                            onClick={toggleMenu}
                            className={`lg:hidden p-2 rounded-full border transition-all duration-300 ${
                                scrolled 
                                    ? "border-slate-200 hover:bg-slate-50 text-slate-800" 
                                    : "border-white/20 hover:bg-white/5 text-white"
                            }`}
                            aria-label="Toggle menu"
                        >
                            <Icon name={isOpen ? "close" : "menu"} size={20} />
                        </button>
                    </div>
                </div>

                {/* Mobile Drawer Overlay */}
                {isOpen && (
                    <div className="lg:hidden fixed inset-x-4 top-24 z-40 bg-white/95 backdrop-blur-2xl border border-slate-200/60 rounded-3xl p-6 shadow-2xl flex flex-col justify-between max-h-[80vh] overflow-y-auto animate-fade-in-up">
                        <div className="space-y-1">
                            {navLinks.map((link, idx) => {
                                const active = pathname === link.href;
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        style={{ animationDelay: `${idx * 0.04}s` }}
                                        className={`flex items-center justify-between px-5 py-3.5 rounded-2xl text-sm font-bold uppercase tracking-wider transition-all animate-fade-in-right ${
                                            active
                                                ? "text-sky-600 bg-sky-50 border border-slate-200/40"
                                                : "text-slate-700 hover:text-sky-650 hover:bg-slate-50"
                                        }`}
                                    >
                                        {link.label}
                                        <Icon name="arrowRight" size={14} className={`opacity-50 ${active ? "text-sky-600" : ""}`} />
                                    </Link>
                                );
                            })}
                        </div>
                        <div className="mt-6 pt-6 border-t border-slate-100">
                            <Link
                                href="/contact"
                                className="block w-full py-3.5 rounded-2xl bg-sky-500 text-white text-center text-xs font-bold uppercase tracking-widest shadow-xl shadow-sky-500/20"
                            >
                                Get in Touch
                            </Link>
                        </div>
                    </div>
                )}
            </header>
        </>
    );
}
