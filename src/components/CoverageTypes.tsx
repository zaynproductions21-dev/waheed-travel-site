const coverageCards = [
  {
    title: "Single Trip",
    description:
      "Comprehensive cover for a one-off holiday or business trip. Includes medical emergencies, cancellation, baggage, and personal liability from just a few pounds.",
    icon: (
      <svg
        className="h-7 w-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
        />
      </svg>
    ),
    accent: "primary",
  },
  {
    title: "Annual Multi-Trip",
    description:
      "Perfect for frequent travellers. Unlimited trips throughout the year with the same great cover, saving you time and money on every booking.",
    icon: (
      <svg
        className="h-7 w-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
    accent: "primary",
  },
  {
    title: "Hajj & Umrah",
    description:
      "Specialist cover designed for pilgrimages to Makkah and Madinah. Includes Ihram replacement, missed departure for religious obligations, and extended medical cover.",
    icon: (
      <svg
        className="h-7 w-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
        />
      </svg>
    ),
    accent: "gold",
  },
  {
    title: "Family Plans",
    description:
      "Cover the whole family under one policy. Children go free when travelling with parents, and you get a single point of contact for any claims or queries.",
    icon: (
      <svg
        className="h-7 w-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
    ),
    accent: "primary",
  },
  {
    title: "Senior Travel",
    description:
      "No upper age limit and no unfair premiums. Our senior travel insurance is designed for over-65s who deserve the same quality cover and peace of mind.",
    icon: (
      <svg
        className="h-7 w-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    ),
    accent: "primary",
  },
  {
    title: "Pre-Existing Conditions",
    description:
      "Honest, affordable cover that doesn't penalise you for existing health conditions. We assess each case individually to find you the right policy.",
    icon: (
      <svg
        className="h-7 w-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
        />
      </svg>
    ),
    accent: "primary",
  },
];

function getAccentClasses(accent: string) {
  if (accent === "gold") {
    return {
      iconBg: "bg-accent-gold/10",
      iconText: "text-accent-gold",
      hoverBorder: "hover:border-accent-gold/40",
    };
  }
  return {
    iconBg: "bg-primary/10",
    iconText: "text-primary",
    hoverBorder: "hover:border-primary/40",
  };
}

export default function CoverageTypes() {
  return (
    <section id="coverage" className="py-20 lg:py-28 bg-zinc-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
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

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {coverageCards.map((card) => {
            const classes = getAccentClasses(card.accent);
            return (
              <div
                key={card.title}
                className={`rounded-2xl bg-white border border-zinc-100 p-8 transition-all duration-300 hover:shadow-xl ${classes.hoverBorder}`}
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${classes.iconBg} ${classes.iconText}`}
                >
                  {card.icon}
                </div>
                <h3 className="mt-5 text-xl font-semibold text-zinc-900">
                  {card.title}
                </h3>
                <p className="mt-3 text-zinc-600 leading-relaxed">
                  {card.description}
                </p>
                <a
                  href="#quote"
                  className="mt-5 inline-flex items-center text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
                >
                  Get a quote
                  <svg
                    className="ml-1 h-4 w-4"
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
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
