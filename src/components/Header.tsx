"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./Icon";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Ecosystem & Services", href: "/ecosystem" },
  { label: "Projects & Impact", href: "/projects" },
  { label: "Media & Gallery", href: "/gallery" },
  { label: "Careers & Internships", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const isHero = window.scrollY <= 400;
      setScrolled(!isHero);

      // Hide scrollbar strictly when in Hero section, show when scrolled down
      if (isHero && pathname === "/") {
        document.documentElement.classList.add("hide-hero-scrollbar");
      } else {
        document.documentElement.classList.remove("hide-hero-scrollbar");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.documentElement.classList.remove("hide-hero-scrollbar");
    };
  }, [pathname]);

  useEffect(() => {
    setIsOpen(false);
    document.body.style.overflow = "unset";
  }, [pathname]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    document.body.style.overflow = !isOpen ? "hidden" : "unset";
  };

  const isHome = pathname === "/";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200/50 py-3 px-2"
          : isHome
          ? "bg-transparent py-5 px-2 max-w-7xl mx-auto"
          : "bg-white border-b border-slate-200/50 py-3 px-2"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 px-2">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold transition-all ${
              !scrolled && isHome
                ? "bg-white/20 text-white border border-white/20"
                : "bg-sky-700 text-white"
            }`}
          >
            <Icon name="wave" size={20} />
          </div>
          <div>
            <div
              className={`font-extrabold text-base tracking-tight leading-none transition-colors ${
                !scrolled && isHome ? "text-white" : "text-slate-900"
              }`}
            >
              AQUATIC{" "}
              <span className={!scrolled && isHome ? "text-cyan-300" : "text-sky-700"}>
                NATURE
              </span>
            </div>
            <div
              className={`text-[10px] font-bold tracking-wider uppercase mt-1 transition-colors ${
                !scrolled && isHome ? "text-white/80" : "text-emerald-700"
              }`}
            >
              Pvt. Ltd. • Since 2023
            </div>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav
          className={`hidden lg:flex items-center gap-1.5 rounded-full px-4 py-1.5 transition-all ${
            !scrolled && isHome
              ? "bg-white/10 backdrop-blur-md border border-white/15"
              : "bg-slate-50 border border-slate-200/50"
          }`}
        >
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? !scrolled && isHome
                      ? "bg-white text-slate-950 font-bold"
                      : "bg-sky-700 text-white font-bold"
                    : !scrolled && isHome
                    ? "text-white/90 hover:text-white hover:bg-white/20"
                    : "text-slate-700 hover:text-slate-950 hover:bg-slate-200/60"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Action */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/contact"
            className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all ${
              !scrolled && isHome
                ? "bg-white text-slate-900 hover:bg-slate-100"
                : "bg-sky-700 hover:bg-sky-800 text-white"
            }`}
          >
            <span>Contact Us</span>
            <Icon name="arrowRight" size={12} />
          </Link>

          <button
            onClick={toggleMenu}
            className={`lg:hidden p-2 rounded-xl transition-colors ${
              !scrolled && isHome
                ? "bg-white/20 text-white border border-white/20"
                : "bg-white text-slate-800 hover:bg-slate-100 border border-slate-200/50"
            }`}
            aria-label="Toggle navigation menu"
          >
            <Icon name={isOpen ? "close" : "menu"} size={20} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-4 right-4 bg-white border border-slate-200/50 rounded-2xl p-4 mt-2 space-y-2 z-50">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                  active
                    ? "bg-sky-700 text-white"
                    : "text-slate-800 bg-slate-50 hover:bg-slate-100"
                }`}
              >
                {link.label}
                <Icon name="arrowRight" size={14} />
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
