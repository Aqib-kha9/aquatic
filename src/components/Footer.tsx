import Link from "next/link";
import { Icon } from "./Icon";
import { company, footerLinks, legalLinks, importantLinks } from "@/data/company";

export default function Footer() {
    return (
        <footer className="relative bg-slate-900 text-slate-300 overflow-hidden">
            {/* Wave decoration */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 via-cyan-500 to-emerald-500" />

            {/* Decorative bubbles */}
            <div className="absolute top-10 right-10 w-40 h-40 rounded-full bg-sky-500/5 blur-3xl" />
            <div className="absolute bottom-10 left-10 w-60 h-60 rounded-full bg-emerald-500/5 blur-3xl" />

            <div className="relative max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500 via-cyan-500 to-emerald-500 flex items-center justify-center">
                                <Icon name="wave" size={28} className="text-white" />
                            </div>
                            <div>
                                <div className="font-bold text-lg text-white">
                                    AQUATIC <span className="gradient-text">Nature</span>
                                </div>
                                <div className="text-[10px] text-slate-400 tracking-wider uppercase">Pvt. Ltd.</div>
                            </div>
                        </div>
                        <p className="text-sm text-slate-400 leading-relaxed mb-4">
                            At Aquatic Nature Private Limited, we are passionate about bringing life to aquatic dreams. Whether it's a small home aquarium or a large-scale fishery, we combine innovation and sustainability to create thriving aquatic environments.
                        </p>
                        <div className="flex items-center gap-3">
                            <a href={company.social.facebook} className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-sky-600 flex items-center justify-center transition-colors"><Icon name="facebook" size={16} /></a>
                            <a href={company.social.instagram} className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-pink-600 flex items-center justify-center transition-colors"><Icon name="instagram" size={16} /></a>
                            <a href={company.social.linkedin} className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-blue-700 flex items-center justify-center transition-colors"><Icon name="linkedin" size={16} /></a>
                            <a href={company.social.youtube} className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-red-600 flex items-center justify-center transition-colors"><Icon name="youtube" size={16} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                            <span className="w-1 h-5 bg-gradient-to-b from-sky-500 to-cyan-500 rounded-full" />
                            About Us
                        </h3>
                        <ul className="space-y-2.5">
                            {footerLinks.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-sm text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-2 group">
                                        <span className="w-0 group-hover:w-3 h-px bg-cyan-400 transition-all" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Important Links */}
                    <div>
                        <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                            <span className="w-1 h-5 bg-gradient-to-b from-cyan-500 to-emerald-500 rounded-full" />
                            Important Links
                        </h3>
                        <ul className="space-y-2.5 max-h-64 overflow-y-auto pr-2">
                            {importantLinks.slice(0, 8).map((link) => (
                                <li key={link.label}>
                                    <a href={link.href} className="text-sm text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-2 group">
                                        <span className="w-0 group-hover:w-3 h-px bg-cyan-400 transition-all" />
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                            <span className="w-1 h-5 bg-gradient-to-b from-emerald-500 to-teal-500 rounded-full" />
                            Contact Info
                        </h3>
                        <div className="space-y-3">
                            <div className="flex items-start gap-3">
                                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0">
                                    <Icon name="location" size={16} className="text-cyan-400" />
                                </div>
                                <p className="text-sm text-slate-400 leading-relaxed">
                                    {company.address.line1}, {company.address.line2}, {company.address.line3}
                                </p>
                            </div>
                            <a href={`mailto:${company.email}`} className="flex items-center gap-3 group">
                                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0">
                                    <Icon name="mail" size={16} className="text-cyan-400" />
                                </div>
                                <span className="text-sm text-slate-400 group-hover:text-cyan-400 transition-colors">{company.email}</span>
                            </a>
                            <a href={`tel:${company.phone}`} className="flex items-center gap-3 group">
                                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0">
                                    <Icon name="phone" size={16} className="text-cyan-400" />
                                </div>
                                <span className="text-sm text-slate-400 group-hover:text-cyan-400 transition-colors">{company.phone}</span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Legal Links */}
                <div className="mt-12 pt-8 border-t border-slate-800 flex flex-wrap items-center justify-center gap-6">
                    {legalLinks.map((link) => (
                        <Link key={link.href} href={link.href} className="text-xs text-slate-500 hover:text-cyan-400 transition-colors">
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Copyright */}
                <div className="mt-8 pt-8 border-t border-slate-800 text-center">
                    <p className="text-sm text-slate-500">
                        © {new Date().getFullYear()} <span className="text-slate-300 font-medium">Aquatic Nature Private Limited</span>, All rights reserved.
                    </p>
                    <p className="text-xs text-slate-600 mt-2">CIN: {company.cin}</p>
                </div>
            </div>
        </footer>
    );
}
