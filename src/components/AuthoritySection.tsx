"use client";

import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

export default function AuthoritySection() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 bg-grey-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple/10 to-transparent" />
      {/* Decorative */}
      <svg className="absolute bottom-8 left-8 w-24 h-24 text-purple/3 animate-float-slower" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="6 4">
        <circle cx="50" cy="50" r="45" />
        <circle cx="50" cy="50" r="30" />
      </svg>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <ScrollReveal>
            <div className="relative">
              <div className="relative bg-gradient-to-br from-grey-200 to-grey-100 rounded-3xl aspect-[4/5] flex items-center justify-center text-grey-400 text-sm overflow-hidden shadow-2xl shadow-grey-300/30">
                <Image
                  src="/druku.jpg"
                  alt="Dr. Uku Ntekim — Implant Specialist"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl px-5 py-3 shadow-xl border border-grey-100">
                <p className="text-xs font-semibold text-purple">8+ Years</p>
                <p className="text-[10px] text-grey-500">Private Practice</p>
              </div>
              {/* Decorative corner */}
              <div className="absolute -top-3 -left-3 w-16 h-16 border-l-2 border-t-2 border-purple/20 rounded-tl-2xl" />
            </div>
          </ScrollReveal>

          {/* Content */}
          <ScrollReveal delay={2}>
            <div>
              <p className="section-label mb-4">Your Implant Specialist</p>
              <div className="gold-line mb-6" />
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-2 leading-tight">
                Dr. Uku Ntekim
              </h2>
              <p className="text-purple font-medium mb-6">
                Group Clinical Director, Beaconhill Smile Group
              </p>

              <p className="text-grey-500 leading-relaxed mb-8">
                Dr. Ntekim brings over eight years of private practice experience
                across Nigeria and the United Kingdom, combining international
                training with a patient-centred approach to implant dentistry.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  "BDS, University of Lagos (2000)",
                  "8+ years private dental practice experience",
                  "Former Dentist, ADP Dental Company, UK (3 years)",
                  "Postgraduate Certificate — Tipton Training Institute, UK (2020)",
                  "Certified in Implantology — CASA DENTE, Lebanon (2021)",
                  "Specialist in General, Aesthetic & Implant Dentistry",
                ].map((cred, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-purple/10 flex items-center justify-center mt-0.5">
                      <svg className="w-3 h-3 text-purple" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <span className="text-sm text-grey-600">{cred}</span>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-2xl p-6 border border-grey-200 shadow-sm">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-purple/20 mb-3">
                  <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V21z" fill="currentColor" />
                  <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 5v3z" fill="currentColor" />
                </svg>
                <p className="text-sm text-grey-600 italic leading-relaxed">
                  &ldquo;Every patient deserves a thorough understanding of their
                  options. My role is to provide clinical clarity, not pressure — so
                  you can make a fully informed decision about your oral health.&rdquo;
                </p>
                <p className="text-xs text-purple font-semibold mt-3">— Dr. Uku Ntekim</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
