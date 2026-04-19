"use client";

import { useState } from "react";

const testimonials = [
  {
    quote:
      "Wire Travel made our Hajj pilgrimage so much less stressful. Knowing we had proper cover for the journey, including specific protection for our religious obligations, gave us real peace of mind. The policy was clear and the team understood exactly what we needed.",
    name: "Fatima Ahmed",
    location: "Birmingham",
    tripType: "Hajj Pilgrimage",
  },
  {
    quote:
      "I have a pre-existing heart condition and was dreading trying to find travel insurance. Wire Travel assessed my situation individually and offered me a fair price without the usual runaround. When I needed to make a claim for a hospital visit in Spain, the money was in my account within two days.",
    name: "Robert Davies",
    location: "Cardiff",
    tripType: "Annual Multi-Trip",
  },
  {
    quote:
      "We took three generations of our family to Turkey last summer — grandparents, parents, and the kids. Wire Travel covered all eight of us under one simple policy. Their family plan saved us over 40% compared to buying individual cover elsewhere.",
    name: "Priya Patel",
    location: "Leicester",
    tripType: "Family Holiday",
  },
  {
    quote:
      "As a 72-year-old, I was quoted ridiculous prices by other insurers. Wire Travel treated me like any other customer. Fair price, excellent cover, and when my luggage went missing in Lisbon, the claims process was genuinely painless.",
    name: "Margaret Thompson",
    location: "Edinburgh",
    tripType: "Senior Travel",
  },
  {
    quote:
      "I travel for business about fifteen times a year. The annual multi-trip policy from Wire Travel is brilliant value and covers everything I need. Their 24/7 support line has been a lifesaver twice now — once in Tokyo and once in New York.",
    name: "James Okonkwo",
    location: "London",
    tripType: "Business Travel",
  },
];

const stats = [
  { value: "4.8/5", label: "Average Rating" },
  { value: "12,000+", label: "Verified Reviews" },
  { value: "97%", label: "Claims Paid" },
  { value: "36hrs", label: "Avg. Claim Time" },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const goTo = (index: number) => {
    setCurrent(index);
  };

  const prev = () => {
    setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  };

  const next = () => {
    setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));
  };

  const testimonial = testimonials[current];

  return (
    <section className="py-20 lg:py-28 bg-dark-bg text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
            Trusted by Thousands
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold">
            What Our Customers Say
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            Real stories from real travellers who chose Wire Travel for their
            peace of mind.
          </p>
        </div>

        {/* Testimonial card */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="relative rounded-2xl bg-zinc-900 border border-zinc-800 p-8 lg:p-12">
            {/* Quote mark */}
            <svg
              className="absolute top-6 left-6 h-10 w-10 text-primary/20"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H0z" />
            </svg>

            <blockquote className="relative z-10">
              <p className="text-lg lg:text-xl text-zinc-200 leading-relaxed italic">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <footer className="mt-8 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary font-bold text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-zinc-400">
                    {testimonial.location} &middot; {testimonial.tripType}
                  </p>
                </div>
              </footer>
            </blockquote>

            {/* Navigation arrows */}
            <div className="absolute top-1/2 -translate-y-1/2 -left-4 lg:-left-6">
              <button
                onClick={prev}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 border border-zinc-700 text-zinc-300 hover:bg-primary hover:text-white hover:border-primary transition-colors"
                aria-label="Previous testimonial"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 -right-4 lg:-right-6">
              <button
                onClick={next}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 border border-zinc-700 text-zinc-300 hover:bg-primary hover:text-white hover:border-primary transition-colors"
                aria-label="Next testimonial"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-8 bg-primary"
                    : "w-2 bg-zinc-700 hover:bg-zinc-600"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Trustpilot placeholder + Stats */}
        <div className="border-t border-zinc-800 pt-12">
          <div className="text-center mb-8">
            <p className="text-sm text-zinc-500 uppercase tracking-wider">
              Rated Excellent on Trustpilot
            </p>
            <div className="flex items-center justify-center gap-1 mt-2">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="h-6 w-6 text-accent-gold"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-zinc-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
