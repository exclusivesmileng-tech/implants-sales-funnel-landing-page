"use client";

import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

const faqs = [
  {
    q: "Are dental implants painful?",
    a: "The procedure is performed under local anaesthesia, so you should not feel pain during placement. Most patients report mild discomfort afterwards, comparable to a routine extraction, which is managed effectively with prescribed medication. We prioritise your comfort throughout.",
  },
  {
    q: "How long do dental implants last?",
    a: "With proper oral hygiene and regular check-ups, dental implants can last a lifetime. The titanium post integrates permanently with your jawbone. The crown may require replacement after 10–15 years due to normal wear, but the implant itself is designed to be permanent.",
  },
  {
    q: "Am I too old for dental implants?",
    a: "Age alone is not a contraindication. Suitability is determined by bone density, overall health, and specific clinical factors. Many patients in their 60s, 70s, and beyond receive implants successfully. Your eligibility will be assessed during your consultation.",
  },
  {
    q: "How long does the process take?",
    a: "The full timeline typically ranges from 3 to 6 months, depending on your case. This includes time for osseointegration (the implant fusing with bone). In some cases, same-day temporary teeth can be placed. Dr. Ntekim will outline your personalised timeline during assessment.",
  },
  {
    q: "What if I need bone grafting first?",
    a: "Some patients require a bone graft to build sufficient bone volume. This is routine and does not disqualify you — it simply extends the timeline slightly. Your 3D CBCT scan will reveal whether this step is necessary.",
  },
  {
    q: "What does the 15% savings include?",
    a: "The current allocation offers eligible patients up to 15% off the total treatment cost, which may include the implant, abutment, and crown. Eligibility is confirmed during consultation and depends on clinical suitability and available spots.",
  },
  {
    q: "Can I spread the cost of treatment?",
    a: "Yes. We offer flexible payment arrangements that can be discussed during your consultation. Our team will work with you to find an approach that suits your circumstances.",
  },
  {
    q: "What happens if I do nothing?",
    a: "Without treatment, the jawbone beneath a missing tooth continues to deteriorate — accelerating over time. Adjacent teeth may shift, bite alignment changes, and the foundation for future treatment becomes increasingly compromised. Early intervention preserves the widest range of options.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 md:py-32 px-6 bg-white relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple/10 to-transparent" />

      <div className="max-w-3xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="section-label mb-4">Common Questions</p>
            <div className="gold-line mx-auto mb-6" />
            <h2 className="font-serif text-3xl md:text-[2.75rem] text-foreground leading-tight">
              Frequently Asked Questions
            </h2>
          </div>
        </ScrollReveal>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <ScrollReveal key={i} delay={Math.min(i + 1, 4) as 1 | 2 | 3 | 4}>
              <div className={`border rounded-2xl overflow-hidden transition-all ${openIndex === i ? "border-purple/20 shadow-lg shadow-purple/5" : "border-grey-200"}`}>
                <button
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-grey-50 transition-colors"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                >
                  <span className="font-semibold text-foreground text-[15px]">{faq.q}</span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${openIndex === i ? "bg-purple text-white rotate-180" : "bg-grey-100 text-grey-500"}`}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openIndex === i ? "max-h-96" : "max-h-0"}`}>
                  <div className="px-6 pb-5">
                    <p className="text-sm text-grey-500 leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
