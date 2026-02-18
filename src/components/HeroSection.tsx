"use client";

import { useEffect, useState } from "react";

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-white via-white to-grey-50">
      {/* Decorative floating SVG vectors */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-purple/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-48 -left-48 w-[600px] h-[600px] bg-purple/3 rounded-full blur-3xl" />

        {/* Floating tooth */}
        <svg className="absolute top-24 right-[12%] w-16 h-16 text-purple/10 animate-float" viewBox="0 0 64 64" fill="currentColor">
          <path d="M32 4c-6 0-11 2-14 6s-4 10-3 16c1 8 3 14 5 20 1 4 3 8 5 10s4 4 7 4 5-2 7-4 4-6 5-10c2-6 4-12 5-20 1-6-1-12-3-16S38 4 32 4z" />
        </svg>

        {/* Floating cross */}
        <svg className="absolute top-[40%] left-[8%] w-10 h-10 text-purple/8 animate-float-slow" viewBox="0 0 40 40" fill="currentColor">
          <rect x="16" y="4" width="8" height="32" rx="4" />
          <rect x="4" y="16" width="32" height="8" rx="4" />
        </svg>

        {/* Floating shield */}
        <svg className="absolute bottom-[30%] right-[8%] w-14 h-14 text-gold/20 animate-float-slower" viewBox="0 0 56 56" fill="currentColor">
          <path d="M28 4L8 14v14c0 12 8 23 20 26 12-3 20-14 20-26V14L28 4z" />
        </svg>

        {/* Dotted circle */}
        <svg className="absolute top-[20%] left-[15%] w-24 h-24 text-purple/5 animate-spin-slow" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6">
          <circle cx="50" cy="50" r="45" />
        </svg>

        {/* Small diamonds */}
        <svg className="absolute bottom-[20%] left-[20%] w-6 h-6 text-purple/10 animate-float" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0L24 12L12 24L0 12Z" /></svg>
        <svg className="absolute top-[60%] right-[15%] w-4 h-4 text-gold/15 animate-float-slow" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0L24 12L12 24L0 12Z" /></svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-32 pb-20 md:pt-40 md:pb-28 text-center">
        {/* Scarcity badge */}
        <div className={`inline-flex items-center gap-2.5 bg-white border border-purple/15 text-purple text-xs font-semibold px-5 py-2.5 rounded-full mb-10 shadow-lg shadow-purple/5 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <span className="w-2 h-2 bg-purple rounded-full animate-pulse-glow" />
          Only 7 Clinical Spots Remaining This Month
        </div>

        <h1 className={`font-serif text-4xl md:text-[3.5rem] lg:text-[4rem] text-foreground leading-[1.1] mb-8 transition-all duration-700 delay-100 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          Got Missing Teeth?{" "}
          <span className="gradient-text">Stop the Damage</span>{" "}
          Before It&apos;s Too Late
        </h1>

        <p className={`text-lg md:text-xl text-grey-600 max-w-2xl mx-auto mb-5 leading-relaxed font-light transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          Missing teeth cause irreversible bone loss, facial changes, and
          long-term oral health complications that worsen every month.
        </p>

        <p className={`text-base text-grey-500 max-w-xl mx-auto mb-12 transition-all duration-700 delay-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          This month, Exclusive Smile has allocated just 13 implant
          consultations with eligibility for up to 15% savings.{" "}
          <strong className="text-purple font-semibold">7 spots remain.</strong>
        </p>

        <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-[400ms] ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <a href="/quiz" className="btn-primary px-10 py-4 rounded-full text-base font-semibold w-full sm:w-auto">
            Book My Consultation
          </a>
          <a href="#consequences" className="text-sm text-grey-500 hover:text-purple transition-colors underline underline-offset-4 decoration-grey-300 hover:decoration-purple">
            Learn why timing matters
          </a>
        </div>

        <div className={`mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 transition-all duration-700 delay-500 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          {["Internationally Trained", "Premium Materials", "8+ Years Experience"].map((label, i) => (
            <span key={i} className="flex items-center gap-2 text-xs text-grey-400 uppercase tracking-widest font-medium">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-purple">
                <path d="M9 12l2 2 4-4" />
                <circle cx="12" cy="12" r="10" strokeWidth="1.5" />
              </svg>
              {label}
            </span>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-grey-50 to-transparent" />
    </section>
  );
}
