import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Confirm Your Implant Assessment | Exclusive Smile",
  description: "You may qualify for a complimentary dental implant assessment.",
};

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-grey-50">
      {/* Header */}
      <div className="border-b border-grey-100 px-6 py-4 bg-white/80 backdrop-blur-sm">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <a href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple to-purple-light flex items-center justify-center shadow-md shadow-purple/15">
              <span className="text-white font-serif text-xs">ES</span>
            </div>
            <span className="font-serif text-sm text-foreground">Exclusive Smile</span>
          </a>
        </div>
      </div>

      <main className="px-6 py-16 md:py-24">
        <div className="max-w-2xl mx-auto">
          {/* Confirmation */}
          <div className="text-center mb-16">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-purple to-purple-light flex items-center justify-center mb-8 shadow-xl shadow-purple/20 animate-fade-in-up">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>

            <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-4 leading-tight">
              Next Step: Confirm Your Implant Assessment
            </h1>
            <p className="text-grey-500 leading-relaxed max-w-lg mx-auto mb-4">
              Based on your responses, you may qualify for a complimentary dental
              implant assessment with our specialist team.
            </p>
            <p className="text-grey-500 leading-relaxed max-w-lg mx-auto mb-8">
              Patients who complete their assessment this month and are clinically
              eligible may also be eligible for savings of up to 15% on implant
              treatment.
            </p>

            <div className="inline-flex items-center gap-2.5 bg-white border border-purple/15 text-purple text-sm font-semibold px-6 py-3 rounded-full shadow-lg shadow-purple/5">
              <span className="w-2 h-2 bg-purple rounded-full animate-pulse-glow" />
              Assessment slots are limited — first-come, first-served
            </div>
          </div>

          {/* What happens next */}
          <div className="bg-white rounded-3xl p-8 md:p-10 mb-10 border border-grey-200 shadow-sm">
            <h2 className="font-serif text-xl text-foreground mb-6">
              What Happens Next
            </h2>
            <div className="space-y-5">
              {[
                { title: "Book Your Assessment Below", desc: "Select a date and time that works best using the calendar below. Morning and afternoon slots are available." },
                { title: "Receive Your Confirmation", desc: "You will receive a confirmation email and SMS with your appointment details, clinic location, and what to bring." },
                { title: "Attend Your Private Assessment", desc: "Meet Dr. Ntekim for a thorough evaluation including clinical examination, 3D imaging (where eligible), and a personalised treatment plan." },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-purple to-purple-light text-white flex items-center justify-center text-xs font-bold shadow-md shadow-purple/15">
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm mb-1">{item.title}</p>
                    <p className="text-sm text-grey-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Calendar embed */}
          <div className="bg-white rounded-3xl border border-grey-200 p-10 md:p-14 text-center mb-10 shadow-sm">
            <h2 className="font-serif text-2xl text-foreground mb-2">Secure Your Assessment Slot</h2>
            <p className="text-sm text-grey-400 mb-8">To avoid missing this window, we recommend booking now.</p>
            <div className="bg-gradient-to-br from-grey-50 to-purple-subtle/20 rounded-2xl p-12 border border-dashed border-grey-300">
              <div className="flex flex-col items-center">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-purple/30 mb-4">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
                  <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" strokeWidth="2" />
                </svg>
                <p className="text-grey-400 text-sm font-medium">Embedded Calendar Widget</p>
                <p className="text-xs text-grey-400 mt-2">Calendly / Cal.com / Custom Booking</p>
              </div>
            </div>
          </div>

          {/* Trust badges */}
          <div className="grid sm:grid-cols-3 gap-5 mb-10">
            {[
              { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>, title: "100% Confidential", desc: "Your details are secure and never shared." },
              { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" /></svg>, title: "No Obligation", desc: "Your consultation is an assessment, not a commitment." },
              { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>, title: "Clinical Excellence", desc: "Internationally trained specialists, premium materials." },
            ].map((badge, i) => (
              <div key={i} className="text-center p-5 bg-white rounded-2xl border border-grey-200 shadow-sm">
                <div className="w-10 h-10 mx-auto rounded-xl bg-purple-subtle flex items-center justify-center text-purple mb-3">{badge.icon}</div>
                <p className="text-xs font-semibold text-foreground mb-1">{badge.title}</p>
                <p className="text-xs text-grey-400">{badge.desc}</p>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div className="text-center border-t border-grey-200 pt-10">
            <p className="text-sm text-grey-400 mb-2">Need assistance? Our patient coordination team is here to help.</p>
            <p className="text-sm text-purple font-semibold">[Insert clinic phone number / WhatsApp link]</p>
          </div>
        </div>
      </main>
    </div>
  );
}
