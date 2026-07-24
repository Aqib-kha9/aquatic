"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";

export default function ContactForm() {
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "General Inquiry",
        message: "",
    });

    const subjects = [
        "General Inquiry",
        "Product Information",
        "Training Programs",
        "Consultancy Services",
        "Franchise Opportunity",
        "Partnership",
        "Career Opportunity",
        "Other",
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setFormData({ name: "", email: "", phone: "", subject: "General Inquiry", message: "" });
        }, 4000);
    };

    return (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-sky-600 to-cyan-600 p-6 text-white">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                        <Icon name="mail" size={24} className="text-white" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold">Send Us a Message</h3>
                        <p className="text-sm text-cyan-100">We'll get back to you within 24 hours</p>
                    </div>
                </div>
            </div>

            {submitted ? (
                <div className="p-10 text-center">
                    <div className="w-20 h-20 mx-auto rounded-full bg-emerald-100 flex items-center justify-center mb-4 animate-fade-in-up">
                        <Icon name="check" size={40} className="text-emerald-600" />
                    </div>
                    <h4 className="text-2xl font-bold text-slate-800 mb-2">Message Sent!</h4>
                    <p className="text-slate-500">Thank you for reaching out. Our team will respond to your inquiry shortly.</p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name *</label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 outline-none transition-all"
                                placeholder="Your full name"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email *</label>
                            <input
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 outline-none transition-all"
                                placeholder="your@email.com"
                            />
                        </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Phone *</label>
                            <input
                                type="tel"
                                required
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 outline-none transition-all"
                                placeholder="+91 98765 43210"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Subject *</label>
                            <select
                                required
                                value={formData.subject}
                                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 outline-none transition-all bg-white"
                            >
                                {subjects.map((s) => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Message *</label>
                        <textarea
                            rows={5}
                            required
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 outline-none transition-all resize-none"
                            placeholder="Tell us how we can help you..."
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all"
                    >
                        Send Message
                        <Icon name="arrowRight" size={18} />
                    </button>
                </form>
            )}
        </div>
    );
}
