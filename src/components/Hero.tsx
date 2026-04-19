export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-24 pb-16 lg:pt-32 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column - copy */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
              FCA Regulated Travel Insurance
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 leading-tight">
              Travel Insurance That Actually{" "}
              <span className="text-primary">Makes Sense</span>
            </h1>
            <p className="mt-6 text-lg text-zinc-600 leading-relaxed max-w-xl">
              Crystal-clear policies you can actually understand. Fast claims
              that respect your time. Specialist cover for every kind of
              journey — from family holidays to Hajj and Umrah pilgrimages.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="#quote"
                className="inline-flex items-center justify-center rounded-lg bg-primary px-7 py-3.5 text-base font-semibold text-white hover:bg-primary-dark transition-colors"
              >
                Get Your Quote in 60 Seconds
              </a>
              <a
                href="#coverage"
                className="inline-flex items-center justify-center rounded-lg border-2 border-zinc-200 px-7 py-3.5 text-base font-semibold text-zinc-700 hover:border-primary hover:text-primary transition-colors"
              >
                See Our Coverage Options
              </a>
            </div>

            {/* Trust signals */}
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
              <div className="flex items-center gap-2">
                <svg
                  className="h-5 w-5 text-secondary"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm font-medium text-zinc-600">
                  FCA Regulated
                </span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="h-5 w-5 text-secondary"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm font-medium text-zinc-600">
                  4.8/5 Customer Rating
                </span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="h-5 w-5 text-secondary"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm font-medium text-zinc-600">
                  97% Claims Paid
                </span>
              </div>
            </div>
          </div>

          {/* Right column - visual / stats card */}
          <div className="relative">
            <div className="rounded-2xl bg-gradient-to-br from-primary/5 via-primary/10 to-accent-teal/10 p-8 lg:p-10">
              <div className="space-y-6">
                {/* Stat cards */}
                <div className="rounded-xl bg-white p-6 shadow-lg">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <svg
                        className="h-6 w-6 text-primary"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-zinc-900">
                        48 Hours
                      </p>
                      <p className="text-sm text-zinc-500">
                        Average claims processing
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-white p-6 shadow-lg">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                      <svg
                        className="h-6 w-6 text-secondary"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-zinc-900">
                        150,000+
                      </p>
                      <p className="text-sm text-zinc-500">
                        Travellers covered this year
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-white p-6 shadow-lg">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent-gold/10">
                      <svg
                        className="h-6 w-6 text-accent-gold"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-zinc-900">
                        195 Countries
                      </p>
                      <p className="text-sm text-zinc-500">
                        Worldwide coverage available
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
