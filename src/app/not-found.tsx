import Link from "next/link";
import { Icon } from "@/components/Icon";

export default function NotFound() {
    return (
        <section className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-sky-900 via-slate-900 to-cyan-900 relative overflow-hidden px-6">
            {/* Decorative */}
            <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-sky-500/10 blur-3xl animate-float" />
            <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl animate-float" style={{ animationDelay: "2s" }} />

            <div className="relative text-center text-white max-w-lg">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 mb-8 animate-float">
                    <Icon name="wave" size={48} className="text-cyan-300" />
                </div>

                <h1 className="text-8xl md:text-9xl font-bold gradient-text mb-4">404</h1>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Page Not Found</h2>
                <p className="text-slate-300 mb-8 leading-relaxed">
                    Oops! The page you're looking for seems to have drifted away into the deep ocean. Let's get you back to shore.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 text-white font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
                    >
                        <Icon name="home" size={18} />
                        Back to Home
                    </Link>
                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold hover:bg-white/20 transition-all"
                    >
                        <Icon name="mail" size={18} />
                        Contact Us
                    </Link>
                </div>
            </div>
        </section>
    );
}
