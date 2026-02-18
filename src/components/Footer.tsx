export default function Footer() {
  return (
    <footer className="py-14 px-6 bg-foreground text-white/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple to-purple-light flex items-center justify-center">
              <span className="text-white font-serif text-sm">ES</span>
            </div>
            <div>
              <p className="text-white font-serif text-sm">Exclusive Smile</p>
              <p className="text-[9px] uppercase tracking-[0.2em] text-white/30">Premium Implant Dentistry</p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-xs text-center text-white/30">
          <p className="mb-2">&copy; {new Date().getFullYear()} Exclusive Smile Clinic. All rights reserved.</p>
          <p>
            Exclusive Smile is part of Beaconhill Smile Group. All treatments
            are subject to clinical eligibility. Results may vary. This page
            does not constitute medical advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
