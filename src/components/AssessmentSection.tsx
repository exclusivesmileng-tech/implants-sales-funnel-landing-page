"use client";

import ScrollReveal from "./ScrollReveal";

const inclusions = [
  {
    title: "Personalised Complimentary Consultation",
    description: "A private, one-to-one discussion with our implant team to understand your specific situation, concerns, and goals.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
    ),
  },
  {
    title: "Comprehensive Clinical Evaluation",
    description: "A thorough assessment of your oral health, gum condition, bone density indicators, and existing dental work.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" /><rect x="9" y="3" width="6" height="4" rx="1" /><path d="M9 14l2 2 4-4" /></svg>
    ),
  },
  {
    title: "3D CBCT Scan (Where Eligible)",
    description: "A cone beam computed tomography scan providing detailed 3D imaging of your jaw structure. Eligibility assessed during consultation.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /><circle cx="12" cy="10" r="3" /></svg>
    ),
  },
  {
    title: "Clear, Personalised Treatment Plan",
    description: "A fully outlined treatment plan including timeline, procedure details, and expected outcomes — with no obligation to proceed.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>
    ),
  },
  {
    title: "Savings Eligibility Confirmation",
    description: "Confirmation of whether you qualify for up to 15% savings on your implant treatment (applied only after clinical assessment).",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
    ),
  },
];

export default function AssessmentSection() {
  return (
    <section id="assessment" className="py-24 md:py-32 px-6 bg-grey-50 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple/10 to-transparent" />

      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="section-label mb-4">Your Implant Assessment</p>
            <div className="gold-line mx-auto mb-6" />
            <h2 className="font-serif text-3xl md:text-[2.75rem] text-foreground mb-6 leading-tight">
              Here&apos;s What You Get
            </h2>
            <p className="text-grey-500 max-w-xl mx-auto leading-relaxed">
              Every patient receives a comprehensive, no-obligation assessment
              designed to give you complete clarity on your options.
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-4">
          {inclusions.map((item, i) => (
            <ScrollReveal key={i} delay={Math.min(i + 1, 4) as 1 | 2 | 3 | 4}>
              <div className="premium-card bg-white rounded-2xl p-6 md:p-8 flex gap-5 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-purple to-purple-light text-white flex items-center justify-center shadow-md shadow-purple/20">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1.5 text-[15px]">{item.title}</h3>
                  <p className="text-sm text-grey-500 leading-relaxed">{item.description}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="mt-14 text-center">
            <a href="/quiz" className="btn-primary inline-block px-10 py-4 rounded-full text-base font-semibold">
              Book My Consultation
            </a>
            <p className="text-xs text-grey-400 mt-4">No obligation. Completely confidential.</p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
