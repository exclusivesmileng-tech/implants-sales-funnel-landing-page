"use client";

import ScrollReveal from "./ScrollReveal";

export default function FinalCTASection() {
  return (
    <section className="py-24 md:py-32 px-6 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple/10 to-transparent" />
      {/* Decorative */}
      <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-purple/3 rounded-full blur-3xl" />
      <svg className="absolute top-16 left-[10%] w-8 h-8 text-purple/8 animate-float" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0L24 12L12 24L0 12Z" />
      </svg>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <ScrollReveal>
          <p className="section-label mb-4">Take the First Step</p>
          <div className="gold-line mx-auto mb-6" />
          <h2 className="font-serif text-3xl md:text-[2.75rem] text-foreground mb-6 leading-tight">
            Your Smile Deserves the Highest Standard of Care
          </h2>
          <p className="text-grey-500 max-w-xl mx-auto leading-relaxed mb-4">
            With only 7 consultation spots remaining this month, now is the time
            to understand your options. Complete the brief eligibility
            questionnaire to begin.
          </p>
          <p className="text-sm text-grey-400 mb-12">
            No obligation. No pressure. Just clinical clarity.
          </p>

          <a href="/quiz" className="btn-primary inline-block px-12 py-4 rounded-full text-base font-semibold mb-6">
            Book My Consultation
          </a>
        </ScrollReveal>

        {/* Calendar embed */}
        <ScrollReveal>
          <div className="mt-12 bg-gradient-to-br from-grey-50 to-purple-subtle/20 rounded-3xl border border-grey-200 p-10 md:p-14">
            <h3 className="font-serif text-xl text-foreground mb-2">Secure Your Assessment Slot</h3>
            <p className="text-sm text-grey-400 mb-8">Assessment slots are limited and available on a first-come, first-served basis.</p>
            <div className="bg-white rounded-2xl p-12 border border-dashed border-grey-300">
              <div className="flex flex-col items-center">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-purple/30 mb-4">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                  <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" strokeWidth="2" />
                </svg>
                <p className="text-grey-400 text-sm font-medium">Embedded Calendar Widget</p>
                <p className="text-xs text-grey-400 mt-2">
                  Calendly / Cal.com / Custom Booking Integration
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
