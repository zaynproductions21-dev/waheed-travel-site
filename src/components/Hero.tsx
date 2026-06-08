export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-24 pb-16 lg:pt-32 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column - copy */}
          <div>
            {/* TODO(client): confirm FCA FRN */}
            <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
              Travel Insurance &middot; FCA FRN [to be confirmed]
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
                {/* TODO(client): confirm FCA FRN */}
                <span className="text-sm font-medium text-zinc-600">
                  FCA FRN [to be confirmed]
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
