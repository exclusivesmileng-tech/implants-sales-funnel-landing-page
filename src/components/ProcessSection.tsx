"use client";

import ScrollReveal from "./ScrollReveal";

const steps = [
  {
    title: "Complete the Eligibility Questionnaire",
    description: "A brief 60-second questionnaire to help us understand your situation. This allows us to prepare for your consultation.",
  },
  {
    title: "Book Your Consultation",
    description: "Select a convenient time for your private consultation. You will receive a confirmation email with everything you need.",
  },
  {
    title: "Attend Your Assessment",
    description: "Meet Dr. Ntekim for a thorough evaluation including clinical examination, 3D imaging where appropriate, and a clear discussion of your options — with no obligation.",
  },
  {
    title: "Receive Your Personalised Plan",
    description: "Walk away with a comprehensive treatment plan, clear timeline, and confirmed pricing — including any applicable savings. The decision to proceed is entirely yours.",
  },
];

export default function ProcessSection() {
  return (
    <section className="py-24 md:py-32 px-6 bg-grey-50 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple/10 to-transparent" />

      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="section-label mb-4">Simple &amp; Structured</p>
            <div className="gold-line mx-auto mb-6" />
            <h2 className="font-serif text-3xl md:text-[2.75rem] text-foreground mb-6 leading-tight">
              What Happens Next
            </h2>
            <p className="text-grey-500 max-w-xl mx-auto leading-relaxed">
              We believe in making the process as clear and comfortable as possible.
            </p>
          </div>
        </ScrollReveal>

        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-6 top-8 bottom-8 w-px bg-gradient-to-b from-purple/30 via-purple/15 to-transparent hidden md:block" />

          <div className="space-y-6">
            {steps.map((s, i) => (
              <ScrollReveal key={i} delay={Math.min(i + 1, 4) as 1 | 2 | 3 | 4}>
                <div className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-purple to-purple-light text-white flex items-center justify-center font-serif text-lg shadow-lg shadow-purple/20 relative z-10">
                    {i + 1}
                  </div>
                  <div className="flex-1 bg-white rounded-2xl p-6 border border-grey-200 hover:border-purple/15 hover:shadow-lg hover:shadow-purple/5 transition-all">
                    <h3 className="font-semibold text-foreground mb-2">{s.title}</h3>
                    <p className="text-sm text-grey-500 leading-relaxed">{s.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
