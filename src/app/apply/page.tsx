import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import BackgroundSwirls from "@/components/BackgroundSwirls";
import { img } from "@/lib/images";
import ApplicationForm from "./ApplicationForm";

export const metadata: Metadata = {
  title: "Apply for Homeownership Assistance — FAITH Foundation",
  description:
    "Apply to FAITH Foundation, a 501(c)(3) nonprofit in Burnet, Texas, for a down payment voucher and homebuyer instruction. FAITH Foundation does not pay rent or provide eviction assistance.",
  alternates: { canonical: "/apply" },
};

const STEPS_OVERVIEW = [
  {
    number: "1",
    title: "Your Information",
    body: "Tell us who you are and how to reach you. We respond to every applicant personally.",
  },
  {
    number: "2",
    title: "Household",
    body: "Share details about your household size, income, and employment so we can understand your needs.",
  },
  {
    number: "3",
    title: "Housing Situation",
    body: "Describe your current housing situation and the type of assistance that would help most.",
  },
  {
    number: "4",
    title: "Review & Submit",
    body: "Confirm your information, consent to be contacted, and submit your confidential application.",
  },
];

export default function ApplyPage() {
  return (
    <>
      {/* ===== HERO — dark photo + navy overlay ===== */}
      <section className="relative overflow-hidden bg-navy text-white">
        <img
          src={img("newKeys", 1900)}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-60"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-green-deep/40" />
        <div className="absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-green/10 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-6 pb-20 pt-40 text-center sm:px-8 sm:pt-44">
          <Reveal>
            <span className="inline-flex items-center rounded-full border border-green/50 bg-green/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-green-light backdrop-blur">
              Down Payment Voucher Application
            </span>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-6 text-balance text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
              Apply for <span className="text-gold">assistance</span>
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
              FAITH Foundation helps Texas families move toward owning a home
              through down payment vouchers, homebuyer instruction, and
              referrals to HUD-approved homeownership counseling partners. We
              do not pay rent, past-due balances, or utilities, and we do not
              provide eviction assistance. A voucher adds to the money you bring
              toward your own down payment; it does not replace it. Start your
              application below.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="h-1 bg-gradient-to-r from-transparent via-[#C8A951] to-transparent" aria-hidden />

      {/* ===== WHAT TO EXPECT + STEPS ===== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAFAF5] to-[#e8e4d8]">
        <BackgroundSwirls variant="top-left" />
        <div className="mx-auto max-w-5xl px-6 py-24 sm:px-8 sm:py-32">
          <Reveal>
            <h2 className="mb-3 text-sm font-bold uppercase tracking-widest text-green-dark">
              What to Expect
            </h2>
            <h3 className="heading-underline mb-6 text-3xl font-extrabold text-navy sm:text-4xl">
              A simple, confidential process
            </h3>
          </Reveal>
          <div className="space-y-5 text-lg leading-relaxed text-charcoal/80">
            <Reveal delay={80} as="p">
              We have designed our application to be as
              straightforward and dignified as possible. We know that reaching
              out for help can feel difficult, so we have broken the process into
              four short steps that you can complete in just a few minutes.
              Everything you share is held in strict confidence and used only to
              determine how we can best support your household.
            </Reveal>
            <Reveal delay={140} as="p">
              Once you submit your application, a FAITH Foundation caseworker
              will personally review your information and reach out — typically
              within three business days — to learn more about your situation and
              walk you through the options available to you. Depending on your
              circumstances, assistance may include a down payment voucher
              or a referral to a HUD-approved
              homeownership counseling partner.
            </Reveal>
            <Reveal delay={200} as="p">
              FAITH Foundation serves families of every background, belief, and
              circumstance without condition or preference. There is no cost to
              apply. FAITH Foundation does not provide emergency rent,
              utility, or eviction assistance. If you are facing an eviction or
              an urgent housing emergency, please dial{" "}
              <strong className="text-navy">2-1-1</strong> to reach 2-1-1
              Texas, which connects callers with local emergency resources.
            </Reveal>
          </div>

          {/* Numbered step cards with connector */}
          <ol className="relative mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <span
              aria-hidden
              className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-gold/0 via-gold/40 to-gold/0 lg:block"
            />
            {STEPS_OVERVIEW.map((s, i) => (
              <li key={s.number} className="relative">
                <Reveal delay={i * 100}>
                  <div className="card-surface h-full rounded-3xl p-6 transition-all duration-300">
                    <span
                      aria-hidden
                      className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-xl font-extrabold text-gold ring-4 ring-cream"
                    >
                      {s.number}
                    </span>
                    <h4 className="mt-5 text-base font-bold text-navy">
                      {s.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                      {s.body}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="h-1 bg-gradient-to-r from-transparent via-[#C8A951] to-transparent" aria-hidden />

      {/* ===== APPLICATION FORM ===== */}
      <section className="relative overflow-hidden bg-navy text-white">
        <img
          src={img("familyOutdoors", 1900)}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-10"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy/95 to-navy-dark" />
        <div className="relative mx-auto max-w-3xl px-6 py-24 sm:px-8 sm:py-32">
          <Reveal className="mb-10 text-center">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-widest text-green-light">
              Begin Your Application
            </h2>
            <h3 className="mb-4 text-3xl font-extrabold sm:text-4xl">
              Let&apos;s take the first step together
            </h3>
            <p className="text-lg leading-relaxed text-white/85">
              Complete each step below. Your progress is shown at the top of the
              form. You can move back at any time to review what you have entered.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <ApplicationForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}


