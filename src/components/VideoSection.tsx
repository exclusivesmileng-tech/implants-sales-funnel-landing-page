"use client";

import { useEffect } from "react";
import ScrollReveal from "./ScrollReveal";

const videos = [
  {
    title: "Do dental implants take too long?",
    reelId: "DTnN3X4il4L",
  },
  {
    title: "Are implants as strong as natural teeth?",
    reelId: "DT5MEB3DRoF",
  },
  {
    title: "Best replacement for missing teeth?",
    reelId: "DUIzYQKjYJ2",
  },
  {
    title: "Is the procedure painful?",
    reelId: "DUdWFmuDbeD",
  },
];

const featuredReelId = "DJR1UcLNFp4";

export default function VideoSection() {
  // Load Instagram embed script once
  useEffect(() => {
    if (document.getElementById("ig-embed-script")) return;
    const script = document.createElement("script");
    script.id = "ig-embed-script";
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      const existing = document.getElementById("ig-embed-script");
      if (existing) existing.remove();
    };
  }, []);

  return (
    <section className="py-24 md:py-32 px-6 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple/15 to-transparent" />

      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="section-label mb-4">Watch &amp; Learn</p>
            <div className="gold-line mx-auto mb-6" />
            <h2 className="font-serif text-3xl md:text-[2.75rem] text-foreground mb-6 leading-tight">
              Your Implant Questions, Answered by Our Specialist
            </h2>
            <p className="text-grey-500 max-w-xl mx-auto leading-relaxed">
              Dr. Ntekim addresses the most common concerns patients have about
              dental implants — clearly, honestly, and without pressure.
            </p>
          </div>
        </ScrollReveal>

        {/* 4 Reels grid — embedded inline */}
        <div className="grid md:grid-cols-2 gap-8">
          {videos.map((video, i) => (
            <ScrollReveal key={video.reelId} delay={(i % 4 + 1) as 1 | 2 | 3 | 4}>
              <div>
                <p className="text-sm font-semibold text-foreground mb-3 text-center">
                  {video.title}
                </p>
                <div className="rounded-2xl overflow-hidden border border-grey-200 shadow-sm hover:shadow-lg hover:border-purple/15 transition-all bg-white">
                  <iframe
                    src={`https://www.instagram.com/reel/${video.reelId}/embed/`}
                    className="w-full border-0"
                    height="480"
                    allowFullScreen
                    loading="lazy"
                    title={video.title}
                  />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Featured video — embedded inline */}
        <ScrollReveal>
          <div className="mt-16 bg-grey-50 rounded-3xl p-8 md:p-12 border border-grey-200">
            <h3 className="font-serif text-xl text-foreground mb-2 text-center">
              Featured Video
            </h3>
            <p className="text-sm text-grey-400 text-center mb-8">
              The effects of delaying implant treatment
            </p>
            <div className="max-w-2xl mx-auto rounded-2xl overflow-hidden border border-grey-200 shadow-sm bg-white">
              <iframe
                src={`https://www.instagram.com/reel/${featuredReelId}/embed/`}
                className="w-full border-0"
                height="520"
                allowFullScreen
                loading="lazy"
                title="The effects of delaying implant treatment"
              />
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="mt-12 text-center">
            <a href="/quiz" className="btn-primary inline-block px-10 py-4 rounded-full text-base font-semibold">
              Book My Consultation
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
