import { Icon } from "@/components/Icon";
import { impactHighlights } from "@/data/company";

export default function ImpactHighlightsSection() {
    return (
        <section className="py-20 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-14">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold uppercase tracking-wider mb-4">
                        <Icon name="trophy" size={12} />
                        Our Impact
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-4">
                        Making a <span className="gradient-text">Real Difference</span>
                    </h2>
                    <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto">
                        Numbers that reflect our commitment to sustainable aquatic and agricultural development.
                    </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {impactHighlights.map((item, i) => (
                        <div
                            key={item.label}
                            className="group relative bg-gradient-to-br from-white to-sky-50/50 rounded-2xl p-8 border border-slate-100 text-center card-hover overflow-hidden"
                        >
                            {/* Animated ring */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border-2 border-dashed border-sky-100 group-hover:border-sky-300 group-hover:rotate-180 transition-all duration-1000" />

                            <div className="relative">
                                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-600 flex items-center justify-center shadow-lg mb-4 group-hover:scale-110 transition-transform">
                                    <Icon name={item.icon} size={32} className="text-white" />
                                </div>
                                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">{item.value}</div>
                                <div className="text-sm text-slate-500 font-medium">{item.label}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
