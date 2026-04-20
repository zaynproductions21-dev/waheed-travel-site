"use client";

import { useState } from "react";
import Navigation from "@/components/Navigation";
import QuoteForm from "@/components/QuoteForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

/* ------------------------------------------------------------------ */
/*  V2 — Full Bleed Visual / Moody Premium                           */
/* ------------------------------------------------------------------ */

const coverageCards = [
  {
    title: "Single Trip",
    description: "Comprehensive cover for a one-off holiday or business trip.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
      </svg>
    ),
  },
  {
    title: "Annual Multi-Trip",
    description: "Unlimited trips throughout the year with the same great cover.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Hajj & Umrah",
    description: "Specialist cover designed for pilgrimages to Makkah and Madinah.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
  },
  {
    title: "Family Plans",
    description: "Cover the whole family under one policy. Children go free.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: "Senior Travel",
    description: "No upper age limit and no unfair premiums for over-65s.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    title: "Pre-Existing Conditions",
    description: "Honest, affordable cover that does not penalise you.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
  },
];

const benefits = [
  {
    title: "Transparency First",
    description:
      "No hidden exclusions, no confusing jargon. Every policy is written in plain English so you know exactly what you are covered for.",
    icon: (
      <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
  },
  {
    title: "Cultural Understanding",
    description:
      "We serve a diverse community. Specialist Hajj and Umrah cover, multilingual support in English, Arabic, and Urdu.",
    icon: (
      <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
      </svg>
    ),
  },
  {
    title: "48-Hour Claims Promise",
    description:
      "Straightforward claims processed within 48 hours. Our average settlement time is 36 hours. 97% of claims are paid out.",
    icon: (
      <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: "24/7 Emergency Support",
    description:
      "Our dedicated support team is available around the clock, every day of the year, wherever you are in the world.",
    icon: (
      <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
];

const testimonials = [
  {
    quote:
      "Wire Travel made our Hajj pilgrimage so much less stressful. Knowing we had proper cover for the journey gave us real peace of mind.",
    name: "Fatima Ahmed",
    location: "Birmingham",
    tripType: "Hajj Pilgrimage",
  },
  {
    quote:
      "I have a pre-existing heart condition and was dreading trying to find travel insurance. Wire Travel assessed my situation individually and offered me a fair price.",
    name: "Robert Davies",
    location: "Cardiff",
    tripType: "Annual Multi-Trip",
  },
  {
    quote:
      "We took three generations of our family to Turkey last summer. Wire Travel covered all eight of us under one simple policy.",
    name: "Priya Patel",
    location: "Leicester",
    tripType: "Family Holiday",
  },
];

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

export default function V2Page() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  return (
    <>
      <Navigation />
      <main>
        {/* -------- Trust signal floating bar -------- */}
        <div className="fixed top-16 left-0 right-0 z-40 bg-dark-bg/90 backdrop-blur-sm border-b border-zinc-800">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center gap-6 sm:gap-10 py-2 text-xs sm:text-sm text-zinc-300">
              <span className="flex items-center gap-1.5">
                <svg className="h-4 w-4 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                FCA Regulated
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="h-4 w-4 text-accent-gold" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                4.8/5 Rating
              </span>
              <span className="hidden sm:flex items-center gap-1.5">
                <svg className="h-4 w-4 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                97% Claims Paid
              </span>
              <span className="hidden md:flex items-center gap-1.5">
                <svg className="h-4 w-4 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                150,000+ Travellers Covered
              </span>
            </div>
          </div>
        </div>

        {/* -------- Full-bleed hero -------- */}
        <section className="relative min-h-screen flex items-end">
          {/* Background with overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-800 to-dark-bg">
            {/* Decorative travel-themed pattern overlay */}
            <div className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
              }}
            />
            {/* Gradient overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent" />
          </div>

          <div className="relative z-10 w-full pb-20 pt-40 lg:pb-32 lg:pt-48">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-white leading-[1.05]">
                  Travel Insurance That Actually{" "}
                  <span className="text-primary">Makes Sense</span>
                </h1>
                <p className="mt-8 text-xl sm:text-2xl text-zinc-300 leading-relaxed max-w-2xl">
                  Crystal-clear policies you can actually understand. Fast claims
                  that respect your time. Specialist cover for every kind of
                  journey.
                </p>
                <div className="mt-10">
                  <a
                    href="#quote"
                    className="inline-flex items-center justify-center rounded-lg bg-primary px-10 py-5 text-lg font-semibold text-white hover:bg-primary-dark transition-colors"
                  >
                    Get Your Quote
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* -------- Coverage horizontal scroll strip -------- */}
        <section id="coverage" className="py-16 bg-dark-bg border-t border-zinc-800">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Insurance for Every Journey
            </h2>
            <p className="text-zinc-400 mb-8">
              Whether it is a weekend city break or a once-in-a-lifetime pilgrimage.
            </p>
          </div>
          <div className="overflow-x-auto pb-4 scrollbar-hide">
            <div className="flex gap-5 px-4 sm:px-6 lg:px-8 min-w-max mx-auto max-w-7xl">
              {coverageCards.map((card) => (
                <div
                  key={card.title}
                  className="w-72 flex-shrink-0 rounded-2xl bg-zinc-900 border border-zinc-800 p-6 hover:border-primary/40 transition-all duration-300 group"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4 group-hover:bg-primary/20 transition-colors">
                    {card.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white">{card.title}</h3>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                    {card.description}
                  </p>
                  <a
                    href="#quote"
                    className="mt-4 inline-flex items-center text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
                  >
                    Get a quote
                    <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* -------- Benefits — large icons, minimal text -------- */}
        <section id="why-wire" className="py-20 lg:py-28 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
                Why Wire Travel
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">
                Insurance Built on Trust, Not Fine Print
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="text-center group">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/5 text-primary group-hover:bg-primary/10 transition-colors mb-6">
                    {benefit.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* -------- Testimonials — photo background large quotes -------- */}
        <section className="py-20 lg:py-28 bg-dark-bg relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent-teal/5" />

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
                Trusted by Thousands
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                What Our Customers Say
              </h2>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="relative rounded-3xl bg-gradient-to-br from-zinc-900 to-zinc-800 border border-zinc-700 p-10 lg:p-16 text-center">
                {/* Large quote mark */}
                <svg
                  className="mx-auto h-16 w-16 text-primary/30 mb-8"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H0z" />
                </svg>

                <blockquote>
                  <p className="text-xl lg:text-2xl xl:text-3xl text-white leading-relaxed font-light italic">
                    &ldquo;{testimonials[currentTestimonial].quote}&rdquo;
                  </p>
                  <footer className="mt-10">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/20 text-primary font-bold text-xl mx-auto mb-3">
                      {testimonials[currentTestimonial].name.charAt(0)}
                    </div>
                    <p className="font-semibold text-white text-lg">
                      {testimonials[currentTestimonial].name}
                    </p>
                    <p className="text-sm text-zinc-400 mt-1">
                      {testimonials[currentTestimonial].location} &middot;{" "}
                      {testimonials[currentTestimonial].tripType}
                    </p>
                  </footer>
                </blockquote>

                {/* Dots */}
                <div className="flex justify-center gap-2 mt-8">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentTestimonial(i)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === currentTestimonial
                          ? "w-8 bg-primary"
                          : "w-2 bg-zinc-600 hover:bg-zinc-500"
                      }`}
                      aria-label={`Go to testimonial ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* -------- Reused components -------- */}
        <QuoteForm />
        <FAQ />

        {/* -------- Dark CTA section -------- */}
        <section className="py-20 lg:py-28 bg-primary">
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
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
