"use client";

import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

const testimonials = [
  {
    name: "Mr. Olalekan Odutosin",
    rating: 8,
    quote:
      "Dr. Uku was very professional throughout the process and always took his time to explain each step along the way. The post-implantation experience has been great as well. No unusual pains. The implant feels like a real tooth.",
    full: "First off, the whole process from the pre-implantation to the final stage was long. At some point, I had to rescan because the crown wasn\u2019t fitting properly. Dr. Uku, however, was very professional throughout the process and always took his time to explain each step along the way. The post-implantation experience has been great as well. No unusual pains. The implant feels like a real tooth. I just have to deal with flossing after every meal. Overall, I will rate my experience so far an 8/10.",
    treatment: "Dental Implant",
  },
  {
    name: "Mr. Efosa Osunde",
    rating: 10,
    quote:
      "Exclusive Smile is the reason I can smile confidently today. From the reception staff to the nurses and the doctor who handled my case, everyone was professional, caring, and supportive.",
    full: "Exclusive Smile is the reason I can smile confidently today. Years ago, I struggled to chew properly. After several tooth extractions, I experienced sagging and flappy cheeks, along with tooth sensitivity and ongoing gum issues. I tried several dentures, but they did not give me the comfort and confidence I was looking for. I knew I needed a better solution, and that was when I decided to go for dental implants. My experience at Exclusive Smile Clinic, from start to finish, was amazing. From the reception staff to the nurses and the doctor who handled my case, everyone was professional, caring, and supportive. Today, I can smile with confidence, and I wholeheartedly recommend Exclusive Smile Clinic \u2014 anytime, any day.",
    treatment: "Full Implant Rehabilitation",
  },
];

export default function SocialProofSection() {
  return (
    <section className="py-24 md:py-32 px-6 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple/10 to-transparent" />
      <svg className="absolute top-12 right-8 w-20 h-20 text-purple/5 animate-float-slow" viewBox="0 0 80 80" fill="currentColor">
        <path d="M40 8c-6 0-10 4-10 10v4c0 6 4 10 10 10s10-4 10-10v-4c0-6-4-10-10-10zM16 50c0-8 10-14 24-14s24 6 24 14v8H16v-8z" />
      </svg>

      <div className="max-w-5xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="section-label mb-4">Patient Experiences</p>
            <div className="gold-line mx-auto mb-6" />
            <h2 className="font-serif text-3xl md:text-[2.75rem] text-foreground mb-6 leading-tight">
              Trusted by Patients Across Lagos
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {testimonials.map((t, i) => (
            <ScrollReveal key={i} delay={(i + 1) as 1 | 2}>
              <TestimonialCard testimonial={t} />
            </ScrollReveal>
          ))}
        </div>

        {/* WhatsApp Testimonials */}
        <ScrollReveal>
          <div className="bg-gradient-to-br from-grey-50 to-purple-subtle/30 rounded-3xl p-8 md:p-12 border border-grey-200">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 bg-[#dcf8c6] text-[#075e54] text-xs font-semibold px-4 py-2 rounded-full mb-4 border border-[#25d366]/20">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Real WhatsApp Conversations
              </div>
              <h3 className="font-serif text-2xl text-foreground mb-3">
                What Our Patients Are Saying
              </h3>
              <p className="text-sm text-grey-500">
                Unedited screenshots from actual patient conversations
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="aspect-[3/4] bg-white rounded-2xl border border-grey-200 flex items-center justify-center shadow-sm hover:shadow-md hover:-translate-y-1 transition-all overflow-hidden">
                  <div className="text-center p-4">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="mx-auto mb-2 text-grey-300">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <path d="M21 15l-5-5L5 21" />
                    </svg>
                    <p className="text-xs text-grey-300">WhatsApp Screenshot {n}</p>
                    <p className="text-[10px] mt-1 text-grey-400">[Upload image]</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-grey-400 text-center mt-6">
              All testimonials shared with patient consent. Names may be obscured for privacy.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[number];
}) {
  const [expanded, setExpanded] = useState(false);
  const t = testimonial;

  return (
    <div className="premium-card bg-white rounded-2xl p-8 flex flex-col h-full">
      {/* Star rating */}
      <div className="flex items-center gap-3 mb-5">
        <div className="flex gap-0.5 text-purple">
          {[...Array(5)].map((_, j) => (
            <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          ))}
        </div>
        <span className="text-xs text-grey-400 font-semibold">
          {t.rating}/10
        </span>
      </div>

      {/* Quote — short or full */}
      <div className="flex-1 mb-6">
        <p className="text-grey-600 text-[15px] leading-relaxed italic">
          &ldquo;{expanded ? t.full : t.quote}&rdquo;
        </p>
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-purple text-xs font-semibold mt-3 hover:underline"
        >
          {expanded ? "Show less" : "Read full review"}
        </button>
      </div>

      {/* Patient info */}
      <div className="border-t border-grey-100 pt-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple to-purple-light flex items-center justify-center text-white text-xs font-bold shadow-md shadow-purple/15">
          {t.name.split(" ").slice(-1)[0]?.[0]}
        </div>
        <div>
          <p className="font-semibold text-foreground text-sm">{t.name}</p>
          <p className="text-xs text-purple font-medium">{t.treatment}</p>
        </div>
      </div>
    </div>
  );
}
