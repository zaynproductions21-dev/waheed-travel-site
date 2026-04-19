export default function CTA() {
  return (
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
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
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
  );
}
