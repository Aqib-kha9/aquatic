import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact Us | AQUATIC Nature Private Limited",
  description: "Contact AQUATIC Nature Private Limited regional office in Bhopal. Call 0755-4481984 or +91-7974901966, email info@aquaticnature.in.",
};

const contactCards = [
  {
    icon: "location",
    title: "Regional Office",
    lines: [
      company.address.building,
      company.address.landmark,
      `${company.address.city}, ${company.address.state} - ${company.address.pincode}`,
    ],
  },
  {
    icon: "phone",
    title: "Phone & Mobile",
    lines: [
      `Tel: ${company.phone}`,
      `Mobile: ${company.mobile}`,
    ],
  },
  {
    icon: "mail",
    title: "Email & Website",
    lines: [
      company.email,
      company.website,
    ],
  },
];

export default function ContactPage() {
  const whatsappHref = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent("Hello AQUATIC Nature! I would like to inquire about your services.")}`;

  return (
    <main className="bg-white text-slate-900 min-h-screen">
      <PageHero
        title="Contact Our Regional Office"
        subtitle="Get in touch with our team in Bhopal for consultancy, project monitoring, training internships, or NGO collaborations."
        breadcrumb="Contact Us"
      />

      {/* Contact Cards */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {contactCards.map((card) => (
              <div key={card.title} className="bg-white border border-slate-200 rounded-2xl p-6 text-center">
                <div className="w-14 h-14 mx-auto rounded-xl bg-sky-50 border border-sky-200 text-sky-800 flex items-center justify-center mb-4 font-bold">
                  <Icon name={card.icon} size={28} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{card.title}</h3>
                <div className="space-y-1 text-xs text-slate-700 font-semibold">
                  {card.lines.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            {/* Form */}
            <div className="bg-white border border-slate-200 p-8 rounded-2xl">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Send Us an Inquiry</h2>
              <p className="text-xs text-slate-600 font-semibold mb-6">
                Fill in your details below and our project team will reach out within 24 business hours.
              </p>
              <ContactForm />
            </div>

            {/* Address Details & Whatsapp */}
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Icon name="certificate" size={20} className="text-sky-700" />
                  Official Corporate Details
                </h3>
                <div className="space-y-3 text-xs text-slate-700 font-semibold">
                  <div className="flex justify-between border-b border-slate-200 pb-2">
                    <span className="text-slate-500">Company CIN:</span>
                    <span className="font-mono text-sky-800 font-bold">{company.cin}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200 pb-2">
                    <span className="text-slate-500">Incorporation Date:</span>
                    <span className="text-emerald-800 font-bold">{company.registrationDate}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200 pb-2">
                    <span className="text-slate-500">Governing Act:</span>
                    <span>{company.registrationAct}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Regional Address:</span>
                    <span className="text-right max-w-xs">{company.address.fullAddress}</span>
                  </div>
                </div>
              </div>

              {/* WhatsApp Quick Chat */}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-emerald-700 hover:bg-emerald-800 text-white rounded-2xl p-6 transition-colors border border-emerald-800"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                      <Icon name="whatsapp" size={28} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Direct WhatsApp Channel</h4>
                      <p className="text-xs text-emerald-100 font-semibold">+91-7974901966</p>
                    </div>
                  </div>
                  <Icon name="arrowRight" size={20} />
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
