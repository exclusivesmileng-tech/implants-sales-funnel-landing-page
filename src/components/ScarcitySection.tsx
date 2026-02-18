"use client";

import ScrollReveal from "./ScrollReveal";

export default function ScarcitySection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-gradient-to-br from-purple via-purple-dark to-purple text-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <svg className="absolute top-8 left-8 w-32 h-32 text-white/5 animate-float-slow" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
          <circle cx="50" cy="50" r="45" /><circle cx="50" cy="50" r="30" /><circle cx="50" cy="50" r="15" />
        </svg>
        <svg className="absolute bottom-8 right-8 w-20 h-20 text-white/5 animate-float" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L24 12L12 24L0 12Z" />
        </svg>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <ScrollReveal>
          <p className="text-[11px] uppercase tracking-[0.25em] text-white/50 font-semibold mb-4">Limited Monthly Allocation</p>
          <h2 className="font-serif text-3xl md:text-[2.75rem] leading-tight mb-6">
            Only 7 Consultation Spots Remain This Month
          </h2>
          <p className="text-white/70 max-w-xl mx-auto leading-relaxed mb-4">
            To maintain our standard of care, Exclusive Smile limits new implant consultations to 13 per month. Once these slots are filled, this offer will close.
          </p>
          <p className="text-white/70 max-w-xl mx-auto leading-relaxed mb-10">
            Patients who secure their consultation this month may also be eligible for up to 15% savings on their treatment plan.
          </p>

          <div className="flex items-center justify-center gap-2.5 mb-12">
            {[...Array(13)].map((_, i) => (
              <div key={i} className={`w-3.5 h-3.5 rounded-full transition-all ${i < 6 ? "bg-white/20" : "bg-white shadow-[0_0_8px_rgba(255,255,255,0.4)] animate-subtle-pulse"}`} style={i >= 6 ? { animationDelay: `${(i - 6) * 0.2}s` } : undefined} />
            ))}
          </div>
          <div className="flex items-center justify-center gap-6 text-xs text-white/40 mb-12">
            <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-white/20" /> Allocated</span>
            <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.4)]" /> Available</span>
          </div>

          <a href="/quiz" className="inline-block bg-white text-purple px-10 py-4 rounded-full text-base font-semibold hover:bg-grey-100 transition-all hover:shadow-xl hover:shadow-black/10 hover:-translate-y-0.5">
            Secure Your Consultation
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
