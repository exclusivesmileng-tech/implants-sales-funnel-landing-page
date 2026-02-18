"use client";

import ScrollReveal from "./ScrollReveal";

const consequences = [
  {
    title: "Jawbone Deterioration",
    description:
      "Without a tooth root to stimulate it, the jawbone begins to resorb — losing up to 25% of its width in the first year alone. This accelerates over time and cannot reverse itself naturally.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 4L8 12v8c0 14 8 22 16 24 8-2 16-10 16-24v-8L24 4z" />
        <path d="M18 24l-2 8M30 24l2 8M24 20v12" opacity="0.5" />
      </svg>
    ),
  },
  {
    title: "Facial Structure Changes",
    description:
      "As bone volume decreases, the lower face collapses inward — creating sunken cheeks, thinning lips, and a prematurely aged appearance.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="24" cy="24" r="20" />
        <circle cx="17" cy="20" r="2" fill="currentColor" />
        <circle cx="31" cy="20" r="2" fill="currentColor" />
        <path d="M16 32c2 3 5 4 8 4s6-1 8-4" />
      </svg>
    ),
  },
  {
    title: "Adjacent Teeth Shift",
    description:
      "Neighbouring teeth gradually drift into the gap, causing bite misalignment, uneven wear, and potential TMJ issues across the entire arch.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M8 36h32" />
        <rect x="10" y="12" width="6" height="20" rx="3" />
        <rect x="21" y="16" width="6" height="16" rx="3" strokeDasharray="3 2" opacity="0.4" />
        <rect x="32" y="12" width="6" height="20" rx="3" />
        <path d="M16 18l5 4M32 18l-5 4" strokeWidth="1" opacity="0.5" />
      </svg>
    ),
  },
  {
    title: "Reduced Chewing Efficiency",
    description:
      "Even a single missing tooth reduces chewing function significantly. This affects nutrition, digestion, and quality of life — limiting the foods you can enjoy.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M24 4c-10 0-18 8-18 18s8 18 18 18 18-8 18-18S34 4 24 4z" />
        <path d="M14 24h20M14 18h20M14 30h20" opacity="0.3" />
        <path d="M24 10v28" strokeWidth="2" />
      </svg>
    ),
  },
];

export default function ProblemSection() {
  return (
    <section id="consequences" className="py-24 md:py-32 px-6 bg-grey-50 relative">
      {/* Decorative element */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent to-purple/20" />

      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="section-label mb-4">Why Waiting Is Not a Neutral Decision</p>
            <div className="gold-line mx-auto mb-6" />
            <h2 className="font-serif text-3xl md:text-[2.75rem] text-foreground mb-6 leading-tight">
              The Consequences of Delaying Treatment
            </h2>
            <p className="text-grey-500 max-w-2xl mx-auto leading-relaxed">
              Many patients assume a missing tooth is merely a cosmetic concern.
              The clinical reality is that the consequences are progressive,
              structural, and increasingly difficult to reverse.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6">
          {consequences.map((item, i) => (
            <ScrollReveal key={i} delay={(i + 1) as 1 | 2 | 3 | 4}>
              <div className="premium-card bg-white rounded-2xl p-8 h-full">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-subtle to-white flex items-center justify-center text-purple mb-6 shadow-sm">
                  {item.icon}
                </div>
                <h3 className="font-serif text-xl text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-grey-500 leading-relaxed text-[15px]">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="mt-14 text-center">
            <p className="text-sm text-grey-400 mb-8 italic max-w-md mx-auto">
              &ldquo;The longer treatment is delayed, the more complex and costly
              it becomes. Early intervention preserves your options.&rdquo;
            </p>
            <a href="/quiz" className="btn-primary inline-block px-8 py-3.5 rounded-full text-sm font-semibold">
              Find Out If You&apos;re Eligible
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
