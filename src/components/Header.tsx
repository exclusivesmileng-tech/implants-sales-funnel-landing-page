"use client";

import { useState, useEffect } from "react";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_2px_20px_rgba(78,4,143,0.06)] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a href="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-purple to-purple-light flex items-center justify-center shadow-lg shadow-purple/20 group-hover:shadow-purple/30 transition-shadow">
            <span className="text-white font-serif text-lg">ES</span>
          </div>
          <div>
            <h1 className="text-lg font-serif text-foreground tracking-tight">
              Exclusive Smile
            </h1>
            <p className="text-[9px] uppercase tracking-[0.25em] text-grey-400 font-medium">
              Premium Implant Dentistry
            </p>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#assessment" className="text-[13px] text-grey-600 hover:text-purple transition-colors font-medium">Assessment</a>
          <a href="#about" className="text-[13px] text-grey-600 hover:text-purple transition-colors font-medium">Our Specialist</a>
          <a href="#faq" className="text-[13px] text-grey-600 hover:text-purple transition-colors font-medium">FAQ</a>
          <a href="/quiz" className="btn-primary px-7 py-2.5 rounded-full text-[13px] font-semibold">Check Your Eligibility</a>
        </nav>

        <button className="md:hidden p-2 text-foreground" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {mobileOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M3 12h18M3 6h18M3 18h18" />}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white/98 backdrop-blur-md border-t border-grey-100 px-6 py-6 space-y-4 animate-fade-in-up">
          <a href="#assessment" className="block text-sm text-grey-600 font-medium py-1" onClick={() => setMobileOpen(false)}>Assessment</a>
          <a href="#about" className="block text-sm text-grey-600 font-medium py-1" onClick={() => setMobileOpen(false)}>Our Specialist</a>
          <a href="#faq" className="block text-sm text-grey-600 font-medium py-1" onClick={() => setMobileOpen(false)}>FAQ</a>
          <a href="/quiz" className="btn-primary block text-center px-6 py-3 rounded-full text-sm font-semibold mt-2">Check Your Eligibility</a>
        </div>
      )}
    </header>
  );
}
