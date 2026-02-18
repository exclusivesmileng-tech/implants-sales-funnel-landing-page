"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type QuizData = {
  situation: string;
  goal: string;
  experience: string;
  implantType: string;
  payment: string;
  location: string;
  timeline: string;
  fullName: string;
  email: string;
  phone: string;
};

const initialData: QuizData = {
  situation: "",
  goal: "",
  experience: "",
  implantType: "",
  payment: "",
  location: "",
  timeline: "",
  fullName: "",
  email: "",
  phone: "",
};

type OffRampType = "not-financially-ready" | "location-barrier" | "researching" | null;

export default function QuizPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [data, setData] = useState<QuizData>(initialData);
  const [offRamp, setOffRamp] = useState<OffRampType>(null);
  const [offRampEmail, setOffRampEmail] = useState("");
  const [offRampName, setOffRampName] = useState("");
  const [offRampPhone, setOffRampPhone] = useState("");
  const [offRampSubmitted, setOffRampSubmitted] = useState(false);

  const totalSteps = 8;
  const progress = (step / totalSteps) * 100;

  const handleSelect = (field: keyof QuizData, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }));

    if (field === "payment" && value === "I'm not financially ready yet") {
      setOffRamp("not-financially-ready");
      return;
    }
    if (field === "location" && value === "No, I'm not close") {
      setOffRamp("location-barrier");
      return;
    }
    if (field === "timeline" && value === "Just researching") {
      setOffRamp("researching");
      return;
    }

    setStep((s) => s + 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Quiz submission:", data);
    router.push("/thank-you");
  };

  const handleOffRampSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Off-ramp submission:", { type: offRamp, name: offRampName, email: offRampEmail, phone: offRampPhone });
    setOffRampSubmitted(true);
  };

  // Off-ramp screens
  if (offRamp && !offRampSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-grey-50 flex items-center justify-center px-6">
        <div className="max-w-lg w-full">
          <a href="/" className="inline-flex items-center gap-2 text-sm text-grey-400 hover:text-purple mb-10 transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
            Back to Exclusive Smile
          </a>

          {offRamp === "not-financially-ready" && (
            <>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple to-purple-light flex items-center justify-center text-white mb-6 shadow-lg shadow-purple/20">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
              </div>
              <h1 className="font-serif text-3xl text-foreground mb-4 leading-tight">
                Thank You for Being Honest
              </h1>
              <p className="text-grey-500 leading-relaxed mb-3">
                Dental implants are a significant investment, and timing is important. The next step for you right now is to:
              </p>
              <ul className="text-grey-500 space-y-2 mb-8 text-sm">
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-purple mt-0.5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                  Understand typical costs and estimates for implants
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-purple mt-0.5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                  Learn about alternative tooth replacement options
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-purple mt-0.5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                  See what preparation looks like before treatment
                </li>
              </ul>
              <p className="text-sm text-grey-400 mb-6">
                Kindly provide your full name and email address, and we&apos;ll share this information with you immediately.
              </p>
            </>
          )}

          {offRamp === "location-barrier" && (
            <>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple to-purple-light flex items-center justify-center text-white mb-6 shadow-lg shadow-purple/20">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
              </div>
              <h1 className="font-serif text-3xl text-foreground mb-4 leading-tight">
                Our Treatments Are Done In-Clinic in Lagos
              </h1>
              <p className="text-grey-500 leading-relaxed mb-8">
                We&apos;ll share helpful resources to help you be more informed about implants. Kindly provide your full name, phone number and email address.
              </p>
            </>
          )}

          {offRamp === "researching" && (
            <>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple to-purple-light flex items-center justify-center text-white mb-6 shadow-lg shadow-purple/20">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
              </div>
              <h1 className="font-serif text-3xl text-foreground mb-4 leading-tight">
                Great — Research Is a Smart First Step
              </h1>
              <p className="text-grey-500 leading-relaxed mb-8">
                Kindly share your full name and email address, and we&apos;ll send a thorough breakdown of the implant procedure, as well as other tooth replacement options.
              </p>
            </>
          )}

          <form onSubmit={handleOffRampSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Full name"
              value={offRampName}
              onChange={(e) => setOffRampName(e.target.value)}
              required
              className="w-full px-5 py-4 rounded-xl border border-grey-200 text-sm focus:outline-none focus:border-purple focus:ring-2 focus:ring-purple/10 bg-white"
            />
            <input
              type="email"
              placeholder="Email address"
              value={offRampEmail}
              onChange={(e) => setOffRampEmail(e.target.value)}
              required
              className="w-full px-5 py-4 rounded-xl border border-grey-200 text-sm focus:outline-none focus:border-purple focus:ring-2 focus:ring-purple/10 bg-white"
            />
            {offRamp === "location-barrier" && (
              <input
                type="tel"
                placeholder="Phone number"
                value={offRampPhone}
                onChange={(e) => setOffRampPhone(e.target.value)}
                required
                className="w-full px-5 py-4 rounded-xl border border-grey-200 text-sm focus:outline-none focus:border-purple focus:ring-2 focus:ring-purple/10 bg-white"
              />
            )}
            <button type="submit" className="btn-primary w-full py-4 rounded-xl text-sm font-semibold">
              Send Me the Resources
            </button>
            <p className="text-xs text-grey-400 text-center">We respect your privacy. No spam, ever.</p>
          </form>
        </div>
      </div>
    );
  }

  // Off-ramp confirmation
  if (offRamp && offRampSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-grey-50 flex items-center justify-center px-6">
        <div className="max-w-lg w-full text-center animate-fade-in-up">
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-purple to-purple-light flex items-center justify-center shadow-xl shadow-purple/20 mb-8">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
          </div>
          <h1 className="font-serif text-3xl text-foreground mb-4">You&apos;re All Set</h1>
          <p className="text-grey-500 leading-relaxed mb-8">
            Check your inbox shortly — your resources are on the way. If you have any questions, do not hesitate to reach out.
          </p>
          <a href="/" className="btn-primary inline-block px-8 py-3.5 rounded-full text-sm font-semibold">
            Return to Exclusive Smile
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-grey-50 flex flex-col">
      {/* Header */}
      <div className="border-b border-grey-100 px-6 py-4 bg-white/80 backdrop-blur-sm">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <a href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple to-purple-light flex items-center justify-center shadow-md shadow-purple/15">
              <span className="text-white font-serif text-xs">ES</span>
            </div>
            <span className="font-serif text-sm text-foreground">Exclusive Smile</span>
          </a>
          <span className="text-xs text-grey-400 font-medium">Takes less than 60 seconds</span>
        </div>
      </div>

      {/* Progress */}
      <div className="px-6 pt-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs text-grey-500 font-semibold">Step {step} of {totalSteps}</span>
            <span className="text-xs text-grey-400">{Math.round(progress)}%</span>
          </div>
          <div className="w-full h-2 bg-grey-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple to-purple-light rounded-full transition-all duration-500 ease-out shadow-sm shadow-purple/30" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      {/* Questions */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-xl w-full">
          {step === 1 && (
            <QuizQuestion
              question="Which best describes your situation?"
              options={["Missing one tooth", "Missing multiple teeth", "Struggling with dentures", "Most teeth are in bad shape"]}
              onSelect={(v) => handleSelect("situation", v)}
            />
          )}

          {step === 2 && (
            <QuizQuestion
              question="What's your main goal?"
              options={["Eat comfortably again", "Smile with confidence", "Get out of pain", "Just exploring options"]}
              onSelect={(v) => handleSelect("goal", v)}
            />
          )}

          {step === 3 && (
            <QuizQuestion
              question="What's your experience with implants?"
              options={["This is my first time", "Researched but didn't do a consultation", "Had a consult, want a second opinion"]}
              onSelect={(v) => handleSelect("experience", v)}
            />
          )}

          {step === 4 && (
            <QuizQuestion
              question="Which option sounds closest to what you're looking for?"
              options={["Single implant", "Implant bridge", "Full-arch / full mouth", "Not sure"]}
              onSelect={(v) => handleSelect("implantType", v)}
            />
          )}

          {step === 5 && (
            <QuizQuestion
              question="How would you prefer to approach treatment costs?"
              options={["I'll need flexible payment options", "I've been saving and can pay outright", "I'm not financially ready yet"]}
              onSelect={(v) => handleSelect("payment", v)}
            />
          )}

          {step === 6 && (
            <QuizQuestion
              question="Are you currently in Lagos or able to visit our practice easily?"
              options={["Yes, I'm in Lagos", "I can travel for treatment", "No, I'm not close"]}
              onSelect={(v) => handleSelect("location", v)}
            />
          )}

          {step === 7 && (
            <QuizQuestion
              question="How soon are you looking to move forward?"
              options={["ASAP", "1–2 months", "Just researching"]}
              onSelect={(v) => handleSelect("timeline", v)}
            />
          )}

          {step === 8 && (
            <div className="animate-fade-in-up">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple to-purple-light flex items-center justify-center text-white mb-6 shadow-lg shadow-purple/20">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
              </div>
              <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-3">
                Final Step — Book Your Slot
              </h2>
              <p className="text-grey-500 mb-8 leading-relaxed">
                Kindly provide your full name, email, and phone number to book your slot this month.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-grey-600 mb-1.5">Full Name</label>
                  <input type="text" value={data.fullName} onChange={(e) => setData((p) => ({ ...p, fullName: e.target.value }))} required placeholder="Enter your full name" className="w-full px-5 py-4 rounded-xl border border-grey-200 text-sm focus:outline-none focus:border-purple focus:ring-2 focus:ring-purple/10 bg-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-grey-600 mb-1.5">Email Address</label>
                  <input type="email" value={data.email} onChange={(e) => setData((p) => ({ ...p, email: e.target.value }))} required placeholder="Enter your email address" className="w-full px-5 py-4 rounded-xl border border-grey-200 text-sm focus:outline-none focus:border-purple focus:ring-2 focus:ring-purple/10 bg-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-grey-600 mb-1.5">Phone Number</label>
                  <input type="tel" value={data.phone} onChange={(e) => setData((p) => ({ ...p, phone: e.target.value }))} required placeholder="Enter your phone number" className="w-full px-5 py-4 rounded-xl border border-grey-200 text-sm focus:outline-none focus:border-purple focus:ring-2 focus:ring-purple/10 bg-white" />
                </div>

                <button type="submit" className="btn-primary w-full py-4 rounded-xl text-sm font-semibold mt-2">
                  Book My Slot
                </button>

                <p className="text-xs text-grey-400 text-center">
                  Your information is kept strictly confidential.
                </p>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function QuizQuestion({ question, options, onSelect }: { question: string; options: string[]; onSelect: (v: string) => void }) {
  return (
    <div className="animate-fade-in-up">
      <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-8 leading-tight">{question}</h2>
      <div className="space-y-3">
        {options.map((opt, i) => (
          <button
            key={i}
            onClick={() => onSelect(opt)}
            className="w-full text-left px-6 py-4.5 rounded-xl border border-grey-200 hover:border-purple hover:bg-purple-subtle/50 transition-all text-sm text-grey-600 hover:text-foreground group bg-white shadow-sm hover:shadow-md"
          >
            <span className="flex items-center gap-3.5">
              <span className="w-6 h-6 rounded-full border-2 border-grey-300 group-hover:border-purple flex items-center justify-center flex-shrink-0 transition-all">
                <span className="w-2.5 h-2.5 rounded-full bg-transparent group-hover:bg-purple transition-colors" />
              </span>
              <span className="font-medium">{opt}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
