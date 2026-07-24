import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { company } from "@/data/company";
import { images } from "@/data/images";

export const metadata: Metadata = {
    title: "Contact Us",
    description: "Get in touch with AQUATIC Nature Pvt. Ltd. for partnerships, services, training programs, or franchise opportunities.",
};

const contactCards = [
    {
        icon: "location",
        title: "Office Address",
        lines: [company.address.line1, company.address.line2, company.address.line3],
        color: "from-sky-500 to-blue-600",
    },
    {
        icon: "phone",
        title: "Phone & Email",
        lines: [company.phone, company.email],
        color: "from-emerald-500 to-teal-600",
        links: [`tel:${company.phone}`, `mailto:${company.email}`],
    },
    {
        icon: "clock",
        title: "Office Hours",
        lines: ["Monday - Saturday", "9:00 AM - 6:00 PM", "Sunday - Closed"],
        color: "from-amber-500 to-orange-600",
    },
];

export default function ContactPage() {
    const whatsappMessage = encodeURIComponent("Hello AQUATIC Nature! I would like to know more about your services.");
    const whatsappHref = `https://wa.me/${company.whatsapp}?text=${whatsappMessage}`;

    return (
        <>
            <PageHero
                title="Contact Us"
                subtitle="Have questions or want to collaborate? We're here to help. Reach out through any of the channels below."
                breadcrumb="Contact Us"
            />

            {/* Contact Cards */}
            <section className="py-16 bg-white border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-3 gap-6">
                        {contactCards.map((card) => (
                            <div key={card.title} className="group bg-white rounded-2xl p-8 border border-slate-100 shadow-sm card-hover text-center">
                                <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center shadow-lg mb-5 group-hover:scale-110 transition-transform`}>
                                    <Icon name={card.icon} size={32} className="text-white" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-800 mb-3">{card.title}</h3>
                                <div className="space-y-1">
                                    {card.lines.map((line, i) => (
                                        card.links ? (
                                            <a key={i} href={card.links[i]} className="block text-sm text-slate-500 hover:text-sky-600 transition-colors">
                                                {line}
                                            </a>
                                        ) : (
                                            <p key={i} className="text-sm text-slate-500">{line}</p>
                                        )
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Form + Map */}
            <section className="py-20 bg-gradient-to-b from-sky-50/30 to-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-10 items-start">
                        {/* Contact Form */}
                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 text-sky-700 text-xs font-semibold uppercase tracking-wider mb-4">
                                <Icon name="mail" size={12} />
                                Contact Form
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                                Let's <span className="gradient-text">Connect</span>
                            </h2>
                            <p className="text-slate-500 mb-8 leading-relaxed">
                                Fill out the form below and our team will get back to you as soon as possible. Whether it's about products, training, consultancy, or partnerships — we're here to help.
                            </p>
                            <ContactForm />
                        </div>

                        {/* Map + Quick Contact */}
                        <div className="space-y-6">
                            {/* Map */}
                            <div className="bg-white rounded-2xl border border-slate-100 shadow-lg overflow-hidden">
                                <div className="bg-gradient-to-r from-sky-600 to-cyan-600 p-4 text-white flex items-center gap-2">
                                    <Icon name="location" size={20} />
                                    <h3 className="font-bold">Find Us on Map</h3>
                                </div>
                                <div className="relative h-72 flex items-center justify-center overflow-hidden">
                                    <Image
                                        src={images.contactMap}
                                        alt="Map showing AQUATIC Nature office location"
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 600px"
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-br from-sky-900/60 to-cyan-900/60" />
                                    <div className="relative text-center">
                                        <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-sky-600 to-cyan-600 flex items-center justify-center shadow-2xl animate-bounce mb-3">
                                            <Icon name="location" size={32} className="text-white" />
                                        </div>
                                        <p className="text-sm font-semibold text-slate-700">AQUATIC Nature Pvt. Ltd.</p>
                                        <p className="text-xs text-slate-500">{company.address.line2}</p>
                                        <a
                                            href={`https://maps.google.com/?q=${encodeURIComponent(`${company.address.line1}, ${company.address.line2}, ${company.address.line3}`)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 mt-3 px-4 py-2 rounded-lg bg-white text-sky-700 text-xs font-semibold shadow-md hover:shadow-lg transition-all"
                                        >
                                            Open in Google Maps
                                            <Icon name="arrowRight" size={12} />
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* WhatsApp Quick Contact */}
                            <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group block bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all overflow-hidden relative"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/10 -translate-y-1/3 translate-x-1/3 group-hover:scale-150 transition-transform duration-700" />
                                <div className="relative flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center flex-shrink-0">
                                        <Icon name="whatsapp" size={32} className="text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold mb-1">Chat on WhatsApp</h3>
                                        <p className="text-sm text-green-50">Quick responses during business hours</p>
                                    </div>
                                    <Icon name="arrowRight" size={24} className="ml-auto group-hover:translate-x-1 transition-transform" />
                                </div>
                            </a>

                            {/* Social Links */}
                            <div className="bg-white rounded-2xl border border-slate-100 shadow-lg p-6">
                                <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                                    <Icon name="users" size={20} className="text-sky-600" />
                                    Follow Us
                                </h3>
                                <div className="flex items-center gap-3">
                                    <a href={company.social.facebook} className="w-11 h-11 rounded-xl bg-blue-600 hover:bg-blue-700 flex items-center justify-center text-white transition-colors">
                                        <Icon name="facebook" size={20} />
                                    </a>
                                    <a href={company.social.instagram} className="w-11 h-11 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 hover:opacity-90 flex items-center justify-center text-white transition-opacity">
                                        <Icon name="instagram" size={20} />
                                    </a>
                                    <a href={company.social.linkedin} className="w-11 h-11 rounded-xl bg-blue-700 hover:bg-blue-800 flex items-center justify-center text-white transition-colors">
                                        <Icon name="linkedin" size={20} />
                                    </a>
                                    <a href={company.social.youtube} className="w-11 h-11 rounded-xl bg-red-600 hover:bg-red-700 flex items-center justify-center text-white transition-colors">
                                        <Icon name="youtube" size={20} />
                                    </a>
                                    <a href={company.social.twitter} className="w-11 h-11 rounded-xl bg-slate-800 hover:bg-slate-900 flex items-center justify-center text-white transition-colors">
                                        <Icon name="twitter" size={18} />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
