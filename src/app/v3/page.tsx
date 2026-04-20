"use client";

import { useState } from "react";
import Navigation from "@/components/Navigation";
import QuoteForm from "@/components/QuoteForm";
import Footer from "@/components/Footer";

/* ------------------------------------------------------------------ */
/*  V3 — Centered Impact / Modern SaaS                                */
/* ------------------------------------------------------------------ */

const coverageCards = [
  {
    title: "Single Trip",
    description:
      "Comprehensive cover for a one-off holiday or business trip. Includes medical emergencies, cancellation, baggage, and personal liability.",
    size: "large",
  },
  {
    title: "Annual Multi-Trip",
    description:
      "Unlimited trips throughout the year with the same great cover, saving you time and money on every booking.",
    size: "large",
  },
  {
    title: "Hajj & Umrah",
    description:
      "Specialist cover for pilgrimages to Makkah and Madinah. Includes Ihram replacement and extended medical cover.",
    size: "small",
  },
  {
    title: "Family Plans",
    description: "Cover the whole family under one policy. Children go free with parents.",
    size: "small",
  },
  {
    title: "Senior Travel",
    description: "No upper age limit and no unfair premiums for over-65s.",
    size: "small",
  },
  {
    title: "Pre-Existing Conditions",
    description: "Honest, affordable cover assessed individually for each case.",
    size: "small",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell Us About Your Trip",
    description:
      "Choose your destination, travel dates, and trip type. Our smart form takes less than 60 seconds to complete. We support single trips, annual multi-trip, family plans, and specialist Hajj and Umrah cover.",
  },
  {
    number: "02",
    title: "Get a Personalised Quote",
    description:
      "We assess your needs individually rather than applying blanket rules. Pre-existing conditions? No problem. Over 65? No age penalties. You get a fair price based on your actual trip, not assumptions.",
  },
  {
    number: "03",
    title: "Travel with Confidence",
    description:
      "Your policy is written in plain English with no hidden exclusions. You will know exactly what you are covered for before you leave. Our policy documents score 9.2 out of 10 for readability.",
  },
  {
    number: "04",
    title: "Claims Paid in 48 Hours",
    description:
      "If something goes wrong, we process straightforward claims within 48 hours. Our average is actually 36 hours. 97% of claims are paid out. No chasing, no runaround, no fine-print surprises.",
  },
];

const metrics = [
  { value: "\u00a331M+", label: "Claims Paid" },
  { value: "97%", label: "Payout Rate" },
  { value: "150,000+", label: "Travellers Protected" },
  { value: "48hrs", label: "Claims Promise" },
  { value: "4.8/5", label: "Customer Rating" },
  { value: "195", label: "Countries Covered" },
];

const faqs = [
  {
    question: "How fast will my claim be processed?",
    answer:
      "We promise to process all straightforward claims within 48 hours of receiving the required documentation. Our average settlement time is actually 36 hours. For more complex claims, we will keep you informed at every stage and aim to resolve them within 5 working days.",
  },
  {
    question: "What does your Hajj and Umrah cover include?",
    answer:
      "Our specialist Hajj and Umrah cover includes everything in our standard travel insurance, plus Ihram garment replacement, missed departure due to religious obligations, extended medical cover in Saudi Arabia, repatriation, and loss of personal belongings at holy sites. We also provide a 24/7 Arabic-speaking helpline.",
  },
  {
    question: "Can I get cover with a pre-existing medical condition?",
    answer:
      "Yes. We do not automatically exclude pre-existing conditions. We assess each case individually and aim to offer cover wherever possible. Conditions such as diabetes, asthma, high blood pressure, and many others are frequently covered at fair premiums.",
  },
  {
    question: "How does family cover work and what does it cost?",
    answer:
      "Our family plans cover two adults and up to four dependent children under a single policy. Children are included at no extra cost. You get one policy document, one point of contact, and one simple claims process for the whole family.",
  },
  {
    question: "Is Wire Travel regulated by the FCA?",
    answer:
      "Yes. Wire Travel is a trading name of Zayn Productions Ltd (Company No. 16892199), which is authorised and regulated by the Financial Conduct Authority (FCA). This means your policy is backed by the Financial Services Compensation Scheme (FSCS).",
  },
];

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

export default function V3Page() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <Navigation />
      <main>
        {/* -------- Centered hero with massive headline -------- */}
        <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-28 bg-white overflow-hidden">
          {/* Subtle background gradient */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-br from-primary/5 via-accent-teal/5 to-transparent rounded-full blur-3xl -z-0" />

          <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
            {/* Pill badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-5 py-2 mb-8">
              <span className="h-2 w-2 rounded-full bg-secondary animate-pulse" />
              <span className="text-sm font-medium text-zinc-600">
                FCA Regulated &bull; Trusted by 150,000+ Travellers
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[1.05]">
              <span className="text-zinc-900">Travel Insurance</span>
              <br />
              <span className="text-zinc-900">That Actually </span>
              <span className="bg-gradient-to-r from-primary via-primary to-accent-teal bg-clip-text text-transparent">
                Makes Sense
              </span>
            </h1>

            <p className="mt-8 text-xl sm:text-2xl text-zinc-500 leading-relaxed max-w-2xl mx-auto">
              Crystal-clear policies you can actually understand. Fast claims
              that respect your time. Specialist cover for every kind of journey
              — from family holidays to Hajj and Umrah pilgrimages.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#quote"
                className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-4 text-base font-semibold text-white hover:bg-primary-dark transition-colors"
              >
                Get Your Quote in 60 Seconds
              </a>
              <a
                href="#coverage"
                className="inline-flex items-center justify-center rounded-lg border-2 border-zinc-200 px-8 py-4 text-base font-semibold text-zinc-700 hover:border-primary hover:text-primary transition-colors"
              >
                See Coverage Options
              </a>
            </div>
          </div>
        </section>

        {/* -------- Logo / trust bar -------- */}
        <section className="py-12 bg-zinc-50 border-y border-zinc-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-center text-sm font-medium text-zinc-400 uppercase tracking-wider mb-6">
              Trusted by families across the UK
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
              {[
                "Trustpilot Rated Excellent",
                "FCA Regulated",
                "FSCS Protected",
                "ABTA Partner",
                "24/7 Support",
              ].map((badge) => (
                <span
                  key={badge}
                  className="text-sm font-semibold text-zinc-400 tracking-wide"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* -------- Coverage bento grid -------- */}
        <section id="coverage" className="py-20 lg:py-28 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
                Coverage Options
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">
                Insurance for Every Kind of Journey
              </h2>
              <p className="mt-4 text-lg text-zinc-600">
                Whether it is a weekend city break or a once-in-a-lifetime
                pilgrimage, we have a policy tailored to your trip.
              </p>
            </div>

            {/* Bento grid: 2 large + 4 small */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {coverageCards.map((card, i) => {
                const isLarge = card.size === "large";
                return (
                  <div
                    key={card.title}
                    className={`rounded-2xl border border-zinc-100 bg-zinc-50 p-8 transition-all duration-300 hover:shadow-xl hover:border-primary/30 group ${
                      isLarge ? "lg:col-span-2 lg:row-span-1" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <span className="inline-block rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary uppercase tracking-wider">
                        {card.title}
                      </span>
                      <svg
                        className="h-5 w-5 text-zinc-300 group-hover:text-primary transition-colors"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </div>
                    <h3 className={`font-bold text-zinc-900 ${isLarge ? "text-2xl" : "text-lg"}`}>
                      {card.title}
                    </h3>
                    <p className={`mt-3 text-zinc-600 leading-relaxed ${isLarge ? "text-base" : "text-sm"}`}>
                      {card.description}
                    </p>
                    <a
                      href="#quote"
                      className="mt-5 inline-flex items-center text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
                    >
                      Get a quote
                      <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* -------- Social proof metrics strip -------- */}
        <section className="py-16 bg-dark-bg">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-4">
              {metrics.map((metric) => (
                <div key={metric.label} className="text-center">
                  <p className="text-3xl lg:text-4xl font-bold text-white">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-sm text-zinc-500">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* -------- Benefits as numbered steps -------- */}
        <section id="why-wire" className="py-20 lg:py-28 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
                How It Works
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">
                From Quote to Covered in Minutes
              </h2>
            </div>

            <div className="space-y-16 lg:space-y-24">
              {steps.map((step, index) => {
                const isReversed = index % 2 === 1;
                return (
                  <div
                    key={step.number}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center"
                  >
                    <div className={isReversed ? "lg:order-2" : "lg:order-1"}>
                      <span className="text-7xl lg:text-8xl font-black text-primary/10">
                        {step.number}
                      </span>
                      <h3 className="text-2xl lg:text-3xl font-bold text-zinc-900 -mt-4">
                        {step.title}
                      </h3>
                      <p className="mt-4 text-lg text-zinc-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                    <div className={isReversed ? "lg:order-1" : "lg:order-2"}>
                      <div className="rounded-2xl bg-gradient-to-br from-zinc-50 to-zinc-100 border border-zinc-100 p-12 lg:p-16 flex items-center justify-center">
                        <span className="text-[7rem] lg:text-[9rem] font-black text-primary/5">
                          {step.number}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* -------- Reused quote form -------- */}
        <QuoteForm />

        {/* -------- FAQ side-by-side layout -------- */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
              {/* Left column — header */}
              <div className="lg:col-span-2">
                <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
                  Common Questions
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">
                  Frequently Asked Questions
                </h2>
                <p className="mt-4 text-lg text-zinc-600 leading-relaxed">
                  Straightforward answers to the things our customers ask most.
                  Can not find what you need? Get in touch.
                </p>
                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
                >
                  Contact support
                  <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>

              {/* Right column — accordion */}
              <div className="lg:col-span-3 space-y-4">
                {faqs.map((faq, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <div
                      key={index}
                      className="rounded-2xl border border-zinc-200 overflow-hidden transition-shadow hover:shadow-md"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        className="flex w-full items-center justify-between px-6 py-5 text-left"
                        aria-expanded={isOpen}
                      >
                        <span className="text-base font-semibold text-zinc-900 pr-4">
                          {faq.question}
                        </span>
                        <svg
                          className={`h-5 w-5 flex-shrink-0 text-zinc-400 transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </button>
                      <div
                        className="accordion-content"
                        data-open={isOpen ? "true" : "false"}
                      >
                        <div>
                          <p className="px-6 pb-5 text-zinc-600 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* -------- CTA -------- */}
        <section
          id="contact"
          className="py-20 lg:py-28 bg-primary"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Ready to Travel with Confidence?
            </h2>
            <p className="mt-6 text-lg text-white/80 max-w-2xl mx-auto">
              Get a personalised quote in under 60 seconds. No jargon, no hidden
              fees, just honest travel insurance that protects what matters.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#quote"
                className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-4 text-base font-semibold text-primary hover:bg-zinc-100 transition-colors w-full sm:w-auto"
              >
                Get Your Free Quote
              </a>
              <a
                href="tel:+440800123456"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white/30 px-8 py-4 text-base font-semibold text-white hover:bg-white/10 transition-colors w-full sm:w-auto"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                0800 123 456
              </a>
            </div>
            <p className="mt-8 text-sm text-white/60">
              Lines open Monday to Friday 9am&ndash;6pm, Saturday 10am&ndash;2pm.
              Emergency assistance available 24/7.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
