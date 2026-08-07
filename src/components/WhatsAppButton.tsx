"use client";

import { useState, useEffect } from "react";
import { Icon } from "./Icon";
import { company } from "@/data/company";

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Hide while in Hero section, show when scrolled down past Hero section
      setVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  const message = encodeURIComponent(
    "Hello AQUATIC Nature! I would like to know more about your services."
  );
  const href = `https://wa.me/${company.whatsapp}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group transition-all duration-300 animate-fade-in"
      aria-label="Chat on WhatsApp"
    >
      <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-green-600 hover:bg-green-700 transition-all hover:scale-110">
        <Icon name="whatsapp" size={30} className="text-white" />
      </span>
      <span className="absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-slate-800">
        Chat with us!
      </span>
    </a>
  );
}
