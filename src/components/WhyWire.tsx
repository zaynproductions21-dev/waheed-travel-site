const benefits = [
  {
    title: "Transparency First",
    description:
      "No hidden exclusions, no confusing jargon. Every policy is written in plain English so you know exactly what you are covered for before you buy. We believe trust starts with honesty.",
    detail:
      "Our policy documents have been reviewed by independent consumer clarity experts and scored 9.2 out of 10 for readability.",
    icon: (
      <svg
        className="h-8 w-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
        />
      </svg>
    ),
  },
  {
    title: "Cultural Understanding",
    description:
      "We serve a diverse community of travellers. Our team understands the unique requirements of religious pilgrimages, multi-generational family trips, and international travel across different cultures.",
    detail:
      "Specialist Hajj and Umrah cover, halal-friendly travel guidance, and multilingual customer support available in English, Arabic, and Urdu.",
    icon: (
      <svg
        className="h-8 w-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064"
        />
      </svg>
    ),
  },
  {
    title: "Fast Claims — 48-Hour Promise",
    description:
      "We know that when something goes wrong on a trip, the last thing you need is a slow claims process. That is why we promise to process straightforward claims within 48 hours.",
    detail:
      "97% of claims are paid out. Our average settlement time is 36 hours, well within our 48-hour promise. No chasing, no runaround.",
    icon: (
      <svg
        className="h-8 w-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
  },
  {
    title: "24/7 Emergency Support",
    description:
      "Travel emergencies do not follow office hours. Our dedicated support team is available around the clock, every day of the year, wherever you are in the world.",
    detail:
      "Call, email, or use our app to reach us instantly. Average response time under 3 minutes for emergency calls.",
    icon: (
      <svg
        className="h-8 w-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
        />
      </svg>
    ),
  },
];

export default function WhyWire() {
  return (
    <section id="why-wire" className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
            Why Wire Travel
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">
            Insurance Built on Trust, Not Fine Print
          </h2>
          <p className="mt-4 text-lg text-zinc-600">
            We started Wire Travel because we were tired of policies designed to
            confuse. Here is what makes us different.
          </p>
        </div>

        {/* Alternating layout */}
        <div className="space-y-16 lg:space-y-24">
          {benefits.map((benefit, index) => {
            const isReversed = index % 2 === 1;
            return (
              <div
                key={benefit.title}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
                  isReversed ? "lg:direction-rtl" : ""
                }`}
              >
                <div
                  className={`${isReversed ? "lg:order-2" : "lg:order-1"}`}
                >
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-5">
                    {benefit.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-zinc-900">
                    {benefit.title}
                  </h3>
                  <p className="mt-4 text-zinc-600 leading-relaxed text-lg">
                    {benefit.description}
                  </p>
                  <p className="mt-4 text-sm text-zinc-500 leading-relaxed border-l-2 border-primary/30 pl-4">
                    {benefit.detail}
                  </p>
                </div>
                <div
                  className={`${isReversed ? "lg:order-1" : "lg:order-2"}`}
                >
                  <div className="rounded-2xl bg-gradient-to-br from-primary/5 to-accent-teal/5 p-10 lg:p-14 flex items-center justify-center">
                    <div className="text-primary/20">
                      <svg
                        className="h-32 w-32 lg:h-40 lg:w-40"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={0.5}
                      >
                        {benefit.icon.props.children}
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
