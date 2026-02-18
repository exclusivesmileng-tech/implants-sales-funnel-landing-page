"use client";

import ScrollReveal from "./ScrollReveal";

export default function SolutionSection() {
  return (
    <section className="py-24 md:py-32 px-6 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 -right-32 w-64 h-64 bg-purple/3 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="section-label mb-4">The Clinically Proven Solution</p>
            <div className="gold-line mx-auto mb-6" />
            <h2 className="font-serif text-3xl md:text-[2.75rem] text-foreground mb-6 leading-tight">
              Dental Implants: Permanent, Natural, Bone-Preserving
            </h2>
            <p className="text-grey-500 max-w-2xl mx-auto leading-relaxed">
              A dental implant is a titanium post surgically placed into the
              jawbone, fusing with the bone to create a permanent foundation.
              Unlike bridges or dentures, implants preserve bone structure and
              function exactly like natural teeth.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {[
            {
              icon: (
                <svg width="32" height="32" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M24 44s16-8 16-20V12l-16-6-16 6v12c0 12 16 20 16 20z" />
                  <path d="M18 24l4 4 8-8" strokeWidth="2" />
                </svg>
              ),
              title: "Stops Bone Loss",
              desc: "The titanium post stimulates the jawbone like a natural root, halting resorption and preserving facial structure.",
            },
            {
              icon: (
                <svg width="32" height="32" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="24" cy="24" r="18" />
                  <path d="M24 14v10l7 7" strokeWidth="2" />
                </svg>
              ),
              title: "Permanent Solution",
              desc: "With proper care, implants last a lifetime. No adhesives, no removal, no replacements — just a fixed, natural tooth.",
            },
            {
              icon: (
                <svg width="32" height="32" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M14 34l20-20" strokeWidth="2" />
                  <circle cx="14" cy="34" r="6" />
                  <circle cx="34" cy="14" r="6" />
                  <path d="M8 8l4 4M36 36l4 4M8 40l4-4M36 12l4-4" opacity="0.3" />
                </svg>
              ),
              title: "Full Function Restored",
              desc: "Eat, speak, and smile with confidence. Implants restore 98% of natural chewing power — more than any other option.",
            },
          ].map((item, i) => (
            <ScrollReveal key={i} delay={(i + 1) as 1 | 2 | 3}>
              <div className="text-center p-8 rounded-2xl bg-grey-50 border border-grey-100 hover:border-purple/15 transition-all hover:shadow-lg hover:shadow-purple/5 h-full">
                <div className="w-18 h-18 mx-auto rounded-2xl bg-gradient-to-br from-purple-subtle to-white flex items-center justify-center text-purple mb-6 w-[72px] h-[72px] shadow-sm">
                  {item.icon}
                </div>
                <h3 className="font-serif text-lg text-foreground mb-3">{item.title}</h3>
                <p className="text-sm text-grey-500 leading-relaxed">{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Comparison table */}
        <ScrollReveal>
          <div className="bg-gradient-to-br from-purple-subtle via-white to-purple-subtle rounded-3xl p-8 md:p-12">
            <h3 className="font-serif text-2xl text-foreground mb-2 text-center">
              Implants vs Other Options
            </h3>
            <p className="text-sm text-grey-400 text-center mb-10">See why implants are the gold standard</p>

            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div className="bg-white rounded-2xl p-7 border-2 border-purple/20 shadow-lg shadow-purple/5 relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple text-white text-[10px] font-semibold uppercase tracking-wider px-4 py-1 rounded-full">
                  Recommended
                </div>
                <p className="font-semibold text-purple mb-4 text-base">Dental Implant</p>
                <ul className="text-grey-600 space-y-3">
                  {["Preserves jawbone", "Permanent solution", "No adjacent tooth damage", "Natural feel and function"].map((t, j) => (
                    <li key={j} className="flex items-start gap-2.5">
                      <svg className="w-4 h-4 text-purple mt-0.5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-2xl p-7 border border-grey-200">
                <p className="font-semibold text-grey-400 mb-4 text-base">Bridge</p>
                <ul className="text-grey-500 space-y-3">
                  {["Does not prevent bone loss", "Requires filing adjacent teeth", "Typically lasts 5–10 years"].map((t, j) => (
                    <li key={j} className="flex items-start gap-2.5">
                      <svg className="w-4 h-4 text-grey-300 mt-0.5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-2xl p-7 border border-grey-200">
                <p className="font-semibold text-grey-400 mb-4 text-base">Denture</p>
                <ul className="text-grey-500 space-y-3">
                  {["Accelerates bone loss", "Removable and unstable", "Reduced chewing power"].map((t, j) => (
                    <li key={j} className="flex items-start gap-2.5">
                      <svg className="w-4 h-4 text-grey-300 mt-0.5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
