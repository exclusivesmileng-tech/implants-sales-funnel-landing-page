import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Email Sequences | Exclusive Smile Funnel Reference",
  description: "Complete email sequences for the Exclusive Smile implant funnel.",
};

export default function EmailsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-grey-50">
      <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        <div className="mb-12">
          <a href="/" className="text-sm text-purple hover:underline">&larr; Back to Landing Page</a>
        </div>

        <h1 className="font-serif text-4xl text-foreground mb-4">Email Sequences Reference</h1>
        <p className="text-grey-500 mb-16 leading-relaxed">
          The following sequences are designed for integration with your email marketing platform.
          Each sequence is triggered automatically based on quiz responses.
        </p>

        {/* Sequence 1 */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple to-purple-light text-white flex items-center justify-center font-bold text-sm shadow-md shadow-purple/20">1</div>
            <div>
              <h2 className="font-serif text-2xl text-foreground">Qualified Leads Sequence</h2>
              <p className="text-xs text-grey-400">6 emails &middot; Triggered upon quiz completion</p>
            </div>
          </div>

          <div className="space-y-6">
            <EmailCard number={1} timing="Immediately (Day 0)" subject="You may qualify for 15% off dental implants"
              body={`Hi [First Name],

Based on your responses, you may be a good candidate for dental implants. There are currently 7 spots left to get 15% off dental implants.

Your next step is simple:
Secure your complimentary implant assessment with our specialist team.

During your visit, you'll receive:
• A full clinical evaluation
• A personalised treatment plan
• A 3D CBCT scan (where eligible)
• Clear cost breakdown
• Confirmation of savings eligibility

Assessment slots are first-come, first-served.

👉 Secure your assessment here`} />

            <EmailCard number={2} timing="Day 2" subject="What most people misunderstand about dental implants"
              body={`Hi [First Name],

Before booking, many patients ask:
"Are implants painful?"
"How long do they last?"
"Am I even a candidate?"

We recorded short videos explaining:
• How implants actually work
• Who qualifies
• What recovery looks like
• Why delaying can limit your options

Watch here:
• Do dental implants take too long to complete?
  https://www.instagram.com/reel/DTnN3X4il4L/

• Are implants as strong as natural teeth?
  https://www.instagram.com/reel/DT5MEB3DRoF/

• Are dental implants the best replacement option?
  https://www.instagram.com/reel/DUIzYQKjYJ2/

• Is dental implant a painful procedure?
  https://www.instagram.com/reel/DUdWFmuDbeD/

If you're yet to secure your slot, use the option below.

👉 Book My Assessment`} />

            <EmailCard number={3} timing="Day 4" subject={`"I wish I did this sooner."`}
              body={`Hi [First Name],

[PLACEHOLDER — Replace with real patient case study]

One of our recent patients struggled with missing teeth for years — avoiding certain foods and hiding their smile in photos.

After getting dental implants, their words were:
"I honestly wish I didn't wait this long."

Implants don't just replace teeth — they restore:
• Confidence
• Chewing ability
• Facial structure support

If you've been thinking about it for a while, this may be your sign.

👉 Secure your assessment slot here
(Spots are filling quickly.)`} />

            <EmailCard number={4} timing="Day 6" subject="Waiting can make implants more complex"
              body={`Hi [First Name],

When a tooth is missing for too long, the jawbone begins to shrink.

Over time, this can:
• Limit implant placement options
• Require additional procedures
• Increase treatment cost

That's why we recommend getting assessed sooner rather than later — even if you don't proceed immediately.

Dr. Uku Ntekim talks more about the effects of delay here:
https://www.instagram.com/reel/DJR1UcLNFp4/

This month's 15% savings only apply after clinical eligibility is confirmed.
There are now 4 spots remaining.

👉 Book Your Assessment`} />

            <EmailCard number={5} timing="Day 8" subject="Only 4 implant slots left"
              body={`Hi [First Name],

Quick update —

We now have [X] discounted implant slots remaining this month.

Once the 13 allocated spaces are filled:
• The 15% savings closes
• Consultations remain available at standard rates

If replacing missing teeth is something you've been considering, this is your opportunity.

👉 Secure your assessment before slots close`} />

            <EmailCard number={6} timing="Day 10" subject="Final reminder: Implant savings closing"
              body={`Hi [First Name],

This is a final reminder regarding this month's implant offer.

If you're:
• Missing one or more teeth
• Struggling with dentures
• Avoiding certain foods
• Thinking about implants but unsure

Your assessment is the safest first step.
It gives you clarity — no pressure.

Once the remaining slots are filled, the 15% savings closes.

👉 Secure your spot here

We'd love to help you restore your smile confidently.

— Exclusive Smile Implant Team`} />
          </div>
        </section>

        {/* Sequence 2 */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple to-purple-light text-white flex items-center justify-center font-bold text-sm shadow-md shadow-purple/20">2</div>
            <div>
              <h2 className="font-serif text-2xl text-foreground">Location Barrier Leads</h2>
              <p className="text-xs text-grey-400">1 email &middot; Triggered when location = &ldquo;Not close&rdquo;</p>
            </div>
          </div>

          <div className="space-y-6">
            <EmailCard number={1} timing="Immediately (Day 0)" subject="Dental Implants: What Most People Get Wrong"
              body={`Hi [First Name],

Thank you for taking the time to complete our implant assessment.

Even though you're not currently in Lagos, we still want you to have the right information before making any decisions about dental implants.

Here's something many people don't realise:

Dental implants are not just about replacing a missing tooth. When a tooth is not replaced, the jawbone in that area begins to shrink. Over time, this can lead to facial sagging, bite changes, and difficulty chewing properly.

Implants help preserve the jawbone, maintain facial structure, and restore full bite strength long-term.

Our implantologist explains this clearly in this short video:
https://www.instagram.com/reel/DJR1UcLNFp4/

If you ever decide to explore treatment further — whether in Lagos or elsewhere — here are three important things to keep in mind:

• Proper 3D imaging (CBCT) is essential before treatment
• Implant quality and surgical planning matter significantly
• Long-term success depends on experience and follow-up care

If circumstances change and you're able to visit Lagos in the future, we'll be happy to guide you through the next steps.

You can contact us on WhatsApp via — [WhatsApp link]

Warm regards,
Exclusive Smile Clinic`} />
          </div>
        </section>

        {/* Sequence 3 */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple to-purple-light text-white flex items-center justify-center font-bold text-sm shadow-md shadow-purple/20">3</div>
            <div>
              <h2 className="font-serif text-2xl text-foreground">Researching / Not Financially Ready</h2>
              <p className="text-xs text-grey-400">1 email &middot; Triggered when researching or not financially ready</p>
            </div>
          </div>

          <div className="space-y-6">
            <EmailCard number={1} timing="Immediately" subject="Thinking About Dental Implants? Read This First"
              body={`Hi [First Name],

Thank you for taking the time to complete our implant assessment.

Whether you're still researching or not financially ready yet, it's wise to understand what dental implants truly involve before making any decisions.

Here's a clear breakdown of what the implant process typically looks like:

1. Comprehensive Assessment
This includes a clinical exam and 3D imaging (CBCT scan) to evaluate bone quality and determine the right treatment plan.

2. Treatment Planning
Based on your case — single implant, bridge, or full-arch — a customised surgical plan is created.

3. Implant Placement
The implant (a titanium post) is placed into the jawbone. Healing usually takes a few months as the implant integrates with the bone.

4. Final Restoration
Once healed, a custom crown, bridge, or full-arch prosthesis is attached — restoring function and appearance.

What Determines Implant Success?
• Proper diagnosis and 3D planning
• Sufficient bone support
• The quality of the implant system used
• The experience of the implant surgeon
• Good oral hygiene and aftercare

To conclude, implants aren't the only replacement option for missing teeth. You could also explore alternatives like dentures and dental bridges.

Our implantologist provides more details here:
https://www.instagram.com/p/DTfYBgDjFkJ/

For more enquiries, you can reach out to us here — [WhatsApp link]`} />
          </div>
        </section>

        {/* Implementation notes */}
        <section className="bg-white rounded-3xl p-8 md:p-10 border border-grey-200 shadow-sm">
          <h2 className="font-serif text-xl text-foreground mb-6">Implementation Notes</h2>
          <div className="space-y-4 text-sm text-grey-500">
            <p><strong className="text-foreground">Email Design:</strong> Clean, minimal HTML templates using #4E048F for headings and CTA buttons. Avoid heavy imagery — let copy carry the weight.</p>
            <p><strong className="text-foreground">Personalisation:</strong> Replace [First Name] merge tags. Dynamic fields like [Date] and [Time] should pull from booking system.</p>
            <p><strong className="text-foreground">CRM Tagging:</strong> Tag each lead: &ldquo;Qualified Lead&rdquo;, &ldquo;Location Barrier&rdquo;, &ldquo;Not Financially Ready&rdquo;, or &ldquo;Researching&rdquo;.</p>
            <p><strong className="text-foreground">Sending Schedule:</strong> Business hours (9am–5pm WAT). Avoid Sundays.</p>
            <p><strong className="text-foreground">Compliance:</strong> All emails must include an unsubscribe option.</p>
          </div>
        </section>
      </div>
    </div>
  );
}

function EmailCard({ number, timing, subject, body }: { number: number; timing: string; subject: string; body: string }) {
  return (
    <div className="border border-grey-200 rounded-2xl overflow-hidden bg-white shadow-sm">
      <div className="bg-grey-50 px-6 py-4 border-b border-grey-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-purple bg-purple-subtle px-3 py-1 rounded-full">Email {number}</span>
          <span className="text-xs text-grey-400">{timing}</span>
        </div>
      </div>
      <div className="px-6 py-5">
        <p className="font-semibold text-foreground mb-4 text-sm">Subject: {subject}</p>
        <pre className="text-sm text-grey-500 leading-relaxed whitespace-pre-wrap font-sans">{body}</pre>
      </div>
    </div>
  );
}
