import { Icon } from "@/components/Icon";

const impactMetrics = [
  {
    value: "1,900+",
    label: "Direct Beneficiaries",
    sub: "Farmers, trainees, NGO staff & workers",
    imgUrl: "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=800&q=80",
    avatars: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
    ],
    badgeCount: "+",
    stringHeight: "h-6",
    isTopRow: true,
  },
  {
    value: "49",
    label: "Districts Covered",
    sub: "Across 5 major Indian states",
    imgUrl: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    avatars: [
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
    ],
    badgeCount: "5",
    stringHeight: "h-10",
    isTopRow: true,
  },
  {
    value: "500+",
    label: "Fish Farmers Trained",
    sub: "Across 10 specialized MP districts",
    imgUrl: "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=800&q=80",
    avatars: [
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=100&q=80",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80",
    ],
    badgeCount: "10",
    stringHeight: "h-5",
    isTopRow: true,
  },
  {
    value: "500+",
    label: "Kisan Seminar Farmers",
    sub: "Sustainable & organic techniques",
    imgUrl: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80",
    avatars: [
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80",
    ],
    badgeCount: "+",
    stringHeight: "h-9",
    isTopRow: true,
  },
  {
    value: "200+",
    label: "SRLM Fisheries Trainees",
    sub: "Online state livelihood mission",
    imgUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
    avatars: [
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=100&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=100&q=80",
    ],
    badgeCount: "+",
    stringHeight: "h-6",
    isTopRow: false,
  },
  {
    value: "200+",
    label: "Climate-Smart Farmers",
    sub: "HANS Society Abdullahganj",
    imgUrl: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80",
    avatars: [
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&q=80",
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=100&q=80",
    ],
    badgeCount: "+",
    stringHeight: "h-10",
    isTopRow: false,
  },
  {
    value: "30+",
    label: "Satna Rural Villages",
    sub: "Grassroots outreach projects",
    imgUrl: "https://images.unsplash.com/photo-1589556264800-08ae9e129a8c?auto=format&fit=crop&w=800&q=80",
    avatars: [
      "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=100&q=80",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    ],
    badgeCount: "+",
    stringHeight: "h-5",
    isTopRow: false,
  },
  {
    value: "950+",
    label: "Aquariums Installed",
    sub: "Manufacturing & maintenance",
    imgUrl: "https://images.unsplash.com/photo-1520315342629-6ea920342047?auto=format&fit=crop&w=800&q=80",
    avatars: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
    ],
    badgeCount: "+",
    stringHeight: "h-9",
    isTopRow: false,
  },
];

export default function ImpactHighlightsSection() {
  const topMetrics = impactMetrics.filter((m) => m.isTopRow);
  const bottomMetrics = impactMetrics.filter((m) => !m.isTopRow);

  return (
    <section className="py-10 sm:py-14 bg-white border-t border-b border-slate-200 overflow-hidden">
      {/* Strict px-2 horizontal padding matching user directive */}
      <div className="max-w-7xl mx-auto px-2">
        
        {/* Sleek Split Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 pb-4 border-b border-slate-200">
          <div>
            <h2 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl text-slate-900 tracking-tight uppercase">
              Key Achievements & Impact
            </h2>
          </div>

          <div className="md:text-right max-w-md">
            <p className="text-xs sm:text-sm text-slate-600 font-bold tracking-wide">
              Direct outcome metrics since incorporation on March 28, 2023
            </p>
          </div>
        </div>

        {/* ================= MOBILE / TABLET VIEW (< lg screens) ================= */}
        <div className="lg:hidden relative pl-6 sm:pl-8 space-y-6 my-4">
          {/* Vertical Support Spine Wire for Mobile */}
          <div className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-[3px] bg-slate-800 rounded-full" />

          {impactMetrics.map((item, idx) => (
            <div key={item.label} className="relative flex items-center group">
              
              {/* Connector Ring on Vertical Spine Wire */}
              <div className="absolute -left-[23px] sm:-left-[27px] w-4.5 h-4.5 rounded-full bg-slate-900 border-2 border-sky-500 shadow-sm z-10 shrink-0 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              </div>

              {/* Horizontal Connecting Branch Line to Card */}
              <div className="absolute -left-3 w-3 h-[2px] bg-slate-400 group-hover:bg-sky-600 transition-colors" />

              {/* Mobile Card Container */}
              <div className="w-full relative rounded-[20px] overflow-hidden min-h-[150px] p-4 bg-slate-950 text-white flex flex-col justify-between border border-slate-300 transition-all duration-300 group-hover:border-sky-500">
                
                {/* Full-Bleed Background Image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.imgUrl}
                  alt={item.label}
                  className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:scale-105 transition-transform duration-700"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/15 pointer-events-none" />

                {/* Top Right Overlapping Avatar Badges */}
                <div className="relative z-10 flex items-center justify-end">
                  <div className="flex items-center -space-x-2">
                    {item.avatars.map((avatar, aIdx) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={aIdx}
                        src={avatar}
                        alt="Avatar"
                        className="w-7 h-7 rounded-full border-2 border-white/80 object-cover shadow-sm"
                      />
                    ))}
                    <div className="w-7 h-7 rounded-full bg-black/40 backdrop-blur-md border-2 border-white/80 flex items-center justify-center text-[10px] font-bold text-white shadow-sm">
                      {item.badgeCount}
                    </div>
                  </div>
                </div>

                {/* Bottom Left Stat Counter & Label */}
                <div className="relative z-10 space-y-0.5 pt-3">
                  <div className="font-serif text-3xl sm:text-4xl text-white tracking-tight leading-none font-normal">
                    {item.value}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-white/95 tracking-wide">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-white/75 font-normal">
                    {item.sub}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>


        {/* ================= DESKTOP VIEW (lg+ screens) ================= */}
        <div className="hidden lg:block">
          {/* ================= ROW 1 HANGING WIRE & CARDS ================= */}
          <div className="relative">
            {/* TOP SMOOTH SINE WAVE WIRE WITH INTEGRATED PERFECT CONNECTOR BULLETS */}
            <div className="relative w-full h-10 overflow-visible">
              <svg
                className="w-full h-10 text-slate-800 overflow-visible"
                preserveAspectRatio="none"
                viewBox="0 0 1200 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Continuous Wave Path */}
                <path
                  d="M 0 20 Q 75 2, 150 20 T 450 20 T 750 20 T 1050 20 T 1200 20"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                />

                {/* Mathematically Locked Connector Circles directly on the Wave Path (X = 150, 450, 750, 1050) */}
                {[150, 450, 750, 1050].map((cx, i) => (
                  <g key={i}>
                    {/* Outer Sky Blue Ring */}
                    <circle cx={cx} cy="20" r="9" className="fill-slate-900 stroke-sky-500" strokeWidth="2.5" />
                    {/* Inner White Pulsing Core */}
                    <circle cx={cx} cy="20" r="2.5" className="fill-white" />
                  </g>
                ))}
              </svg>
            </div>

            {/* ROW 1 CARDS GRID */}
            <div className="grid grid-cols-4 gap-5 gap-y-8 items-start -mt-2">
              {topMetrics.map((item, idx) => (
                <div
                  key={item.label}
                  className="relative flex flex-col items-center group animate-subtle-sway"
                  style={{ animationDelay: `${idx * 0.35}s` }}
                >
                  {/* Vertical Hanging String Line */}
                  <div className={`w-[2px] bg-slate-400/80 ${item.stringHeight} transition-all duration-300 group-hover:bg-sky-600 group-hover:w-[3px]`} />

                  {/* Compact Hanging Card Container */}
                  <div className="w-full relative rounded-[22px] overflow-hidden min-h-[160px] sm:min-h-[175px] p-4.5 sm:p-5 bg-slate-950 text-white flex flex-col justify-between border border-slate-300 transition-all duration-500 group-hover:-translate-y-1.5 group-hover:border-sky-500">
                    
                    {/* Full-Bleed Background Image */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.imgUrl}
                      alt={item.label}
                      className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:scale-105 transition-transform duration-700"
                    />

                    {/* Dark Vignette Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/15 pointer-events-none" />

                    {/* Top Right Overlapping Avatar Badges */}
                    <div className="relative z-10 flex items-center justify-end">
                      <div className="flex items-center -space-x-2">
                        {item.avatars.map((avatar, aIdx) => (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            key={aIdx}
                            src={avatar}
                            alt="Avatar"
                            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white/80 object-cover shadow-sm"
                          />
                        ))}
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/40 backdrop-blur-md border-2 border-white/80 flex items-center justify-center text-[11px] font-bold text-white shadow-sm">
                          {item.badgeCount}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Left Stat Counter & Label */}
                    <div className="relative z-10 space-y-0.5 pt-4">
                      <div className="font-serif text-3xl sm:text-4xl text-white tracking-tight leading-none font-normal">
                        {item.value}
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-white/95 tracking-wide">
                        {item.label}
                      </div>
                      <div className="text-[11px] text-white/75 font-normal">
                        {item.sub}
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ================= ROW 2 HANGING WIRE & CARDS ================= */}
          <div className="relative mt-10">
            {/* ROW 2 SMOOTH SINE WAVE WIRE WITH INTEGRATED PERFECT CONNECTOR BULLETS */}
            <div className="relative w-full h-10 overflow-visible">
              <svg
                className="w-full h-10 text-slate-800 overflow-visible"
                preserveAspectRatio="none"
                viewBox="0 0 1200 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Continuous Wave Path */}
                <path
                  d="M 0 20 Q 75 2, 150 20 T 450 20 T 750 20 T 1050 20 T 1200 20"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                />

                {/* Mathematically Locked Connector Circles directly on the Wave Path (X = 150, 450, 750, 1050) */}
                {[150, 450, 750, 1050].map((cx, i) => (
                  <g key={i}>
                    {/* Outer Sky Blue Ring */}
                    <circle cx={cx} cy="20" r="9" className="fill-slate-900 stroke-sky-500" strokeWidth="2.5" />
                    {/* Inner White Pulsing Core */}
                    <circle cx={cx} cy="20" r="2.5" className="fill-white" />
                  </g>
                ))}
              </svg>
            </div>

            {/* ROW 2 CARDS GRID */}
            <div className="grid grid-cols-4 gap-5 gap-y-8 items-start -mt-2">
              {bottomMetrics.map((item, idx) => (
                <div
                  key={item.label}
                  className="relative flex flex-col items-center group animate-subtle-sway"
                  style={{ animationDelay: `${(idx + 4) * 0.35}s` }}
                >
                  {/* Vertical Hanging String Line */}
                  <div className={`w-[2px] bg-slate-400/80 ${item.stringHeight} transition-all duration-300 group-hover:bg-sky-600 group-hover:w-[3px]`} />

                  {/* Compact Hanging Card Container */}
                  <div className="w-full relative rounded-[22px] overflow-hidden min-h-[160px] sm:min-h-[175px] p-4.5 sm:p-5 bg-slate-950 text-white flex flex-col justify-between border border-slate-300 transition-all duration-500 group-hover:-translate-y-1.5 group-hover:border-sky-500">
                    
                    {/* Full-Bleed Background Image */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.imgUrl}
                      alt={item.label}
                      className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:scale-105 transition-transform duration-700"
                    />

                    {/* Dark Vignette Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/15 pointer-events-none" />

                    {/* Top Right Overlapping Avatar Badges */}
                    <div className="relative z-10 flex items-center justify-end">
                      <div className="flex items-center -space-x-2">
                        {item.avatars.map((avatar, aIdx) => (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            key={aIdx}
                            src={avatar}
                            alt="Avatar"
                            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white/80 object-cover shadow-sm"
                          />
                        ))}
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/40 backdrop-blur-md border-2 border-white/80 flex items-center justify-center text-[11px] font-bold text-white shadow-sm">
                          {item.badgeCount}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Left Stat Counter & Label */}
                    <div className="relative z-10 space-y-0.5 pt-4">
                      <div className="font-serif text-3xl sm:text-4xl text-white tracking-tight leading-none font-normal">
                        {item.value}
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-white/95 tracking-wide">
                        {item.label}
                      </div>
                      <div className="text-[11px] text-white/75 font-normal">
                        {item.sub}
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
