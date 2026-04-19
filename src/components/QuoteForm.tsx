"use client";

import { useState } from "react";

type FormData = {
  tripType: string;
  destination: string;
  startDate: string;
  endDate: string;
  travellers: string;
  ages: string;
  coverageLevel: string;
  email: string;
  phone: string;
};

const tripTypes = [
  { value: "single", label: "Single Trip", description: "One-off holiday or business trip" },
  { value: "annual", label: "Annual Multi-Trip", description: "Unlimited trips for a year" },
  { value: "hajj", label: "Hajj & Umrah", description: "Specialist pilgrimage cover" },
  { value: "family", label: "Family Plan", description: "Cover the whole family" },
];

const coverageLevels = [
  {
    value: "essential",
    label: "Essential",
    price: "from \u00a312.99",
    features: [
      "Medical cover up to \u00a35 million",
      "Cancellation up to \u00a31,000",
      "Baggage up to \u00a3500",
      "24/7 emergency helpline",
    ],
  },
  {
    value: "comprehensive",
    label: "Comprehensive",
    price: "from \u00a324.99",
    features: [
      "Medical cover up to \u00a310 million",
      "Cancellation up to \u00a35,000",
      "Baggage up to \u00a32,000",
      "24/7 emergency helpline",
      "Gadget cover included",
      "Travel delay cover",
    ],
    recommended: true,
  },
  {
    value: "premium",
    label: "Premium",
    price: "from \u00a339.99",
    features: [
      "Medical cover up to \u00a315 million",
      "Cancellation up to \u00a310,000",
      "Baggage up to \u00a33,000",
      "24/7 emergency helpline",
      "Gadget cover included",
      "Travel delay cover",
      "Car hire excess waiver",
      "Golf and sports cover",
    ],
  },
];

const steps = ["Trip Type", "Trip Details", "Travellers", "Coverage"];

export default function QuoteForm() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    tripType: "",
    destination: "",
    startDate: "",
    endDate: "",
    travellers: "1",
    ages: "",
    coverageLevel: "",
    email: "",
    phone: "",
  });

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const canProceed = () => {
    switch (step) {
      case 0:
        return formData.tripType !== "";
      case 1:
        return formData.destination !== "" && formData.startDate !== "";
      case 2:
        return formData.travellers !== "" && formData.email !== "";
      case 3:
        return formData.coverageLevel !== "";
      default:
        return false;
    }
  };

  const handleSubmit = () => {
    alert(
      "Thank you! In a production environment, this would submit your quote request. We would contact you at " +
        formData.email +
        " with your personalised quote."
    );
  };

  return (
    <section id="quote" className="py-20 lg:py-28 bg-zinc-50">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
            Get Your Quote
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">
            A Quote in 60 Seconds
          </h2>
          <p className="mt-4 text-lg text-zinc-600">
            Tell us about your trip and we will find the right cover for you.
          </p>
        </div>

        {/* Step indicator */}
        <div className="mb-10">
          <div className="flex items-center justify-between">
            {steps.map((label, i) => (
              <div
                key={label}
                className="flex flex-col items-center flex-1"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                    i <= step
                      ? "bg-primary text-white"
                      : "bg-zinc-200 text-zinc-500"
                  }`}
                >
                  {i < step ? (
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
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  ) : (
                    i + 1
                  )}
                </div>
                <span
                  className={`mt-2 text-xs font-medium hidden sm:block ${
                    i <= step ? "text-primary" : "text-zinc-400"
                  }`}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 h-1 bg-zinc-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-500 rounded-full"
              style={{ width: `${((step + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Form card */}
        <div className="rounded-2xl bg-white border border-zinc-100 shadow-lg p-6 sm:p-10">
          {/* Step 0: Trip Type */}
          {step === 0 && (
            <div>
              <h3 className="text-xl font-semibold text-zinc-900 mb-6">
                What type of trip are you planning?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tripTypes.map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => updateField("tripType", type.value)}
                    className={`rounded-xl border-2 p-5 text-left transition-all ${
                      formData.tripType === type.value
                        ? "border-primary bg-primary/5"
                        : "border-zinc-200 hover:border-zinc-300"
                    }`}
                  >
                    <p className="font-semibold text-zinc-900">{type.label}</p>
                    <p className="text-sm text-zinc-500 mt-1">
                      {type.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Destination & Dates */}
          {step === 1 && (
            <div>
              <h3 className="text-xl font-semibold text-zinc-900 mb-6">
                Where and when are you travelling?
              </h3>
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="destination"
                    className="block text-sm font-medium text-zinc-700 mb-2"
                  >
                    Destination
                  </label>
                  <select
                    id="destination"
                    value={formData.destination}
                    onChange={(e) =>
                      updateField("destination", e.target.value)
                    }
                    className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-zinc-900 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  >
                    <option value="">Select destination</option>
                    <option value="europe">Europe</option>
                    <option value="worldwide-ex-us">
                      Worldwide (excluding USA, Canada, Caribbean)
                    </option>
                    <option value="worldwide">
                      Worldwide (including USA, Canada, Caribbean)
                    </option>
                    <option value="uk">United Kingdom</option>
                    <option value="saudi">
                      Saudi Arabia (Hajj/Umrah)
                    </option>
                  </select>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="startDate"
                      className="block text-sm font-medium text-zinc-700 mb-2"
                    >
                      Departure date
                    </label>
                    <input
                      id="startDate"
                      type="date"
                      value={formData.startDate}
                      onChange={(e) =>
                        updateField("startDate", e.target.value)
                      }
                      className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-zinc-900 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="endDate"
                      className="block text-sm font-medium text-zinc-700 mb-2"
                    >
                      Return date
                    </label>
                    <input
                      id="endDate"
                      type="date"
                      value={formData.endDate}
                      onChange={(e) =>
                        updateField("endDate", e.target.value)
                      }
                      className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-zinc-900 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Traveller details */}
          {step === 2 && (
            <div>
              <h3 className="text-xl font-semibold text-zinc-900 mb-6">
                Who is travelling?
              </h3>
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="travellers"
                    className="block text-sm font-medium text-zinc-700 mb-2"
                  >
                    Number of travellers
                  </label>
                  <select
                    id="travellers"
                    value={formData.travellers}
                    onChange={(e) =>
                      updateField("travellers", e.target.value)
                    }
                    className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-zinc-900 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={String(n)}>
                        {n} {n === 1 ? "traveller" : "travellers"}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="ages"
                    className="block text-sm font-medium text-zinc-700 mb-2"
                  >
                    Ages of travellers (comma-separated)
                  </label>
                  <input
                    id="ages"
                    type="text"
                    placeholder="e.g. 35, 33, 8, 5"
                    value={formData.ages}
                    onChange={(e) => updateField("ages", e.target.value)}
                    className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-zinc-900 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-zinc-700 mb-2"
                  >
                    Email address
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-zinc-900 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-zinc-700 mb-2"
                  >
                    Phone number (optional)
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="07XXX XXXXXX"
                    value={formData.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-zinc-900 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Coverage level */}
          {step === 3 && (
            <div>
              <h3 className="text-xl font-semibold text-zinc-900 mb-6">
                Choose your level of cover
              </h3>
              <div className="space-y-4">
                {coverageLevels.map((level) => (
                  <button
                    key={level.value}
                    type="button"
                    onClick={() =>
                      updateField("coverageLevel", level.value)
                    }
                    className={`w-full rounded-xl border-2 p-6 text-left transition-all relative ${
                      formData.coverageLevel === level.value
                        ? "border-primary bg-primary/5"
                        : "border-zinc-200 hover:border-zinc-300"
                    }`}
                  >
                    {level.recommended && (
                      <span className="absolute -top-3 right-4 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-white">
                        Recommended
                      </span>
                    )}
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-lg font-semibold text-zinc-900">
                          {level.label}
                        </p>
                        <p className="text-sm font-medium text-primary mt-1">
                          {level.price}
                        </p>
                      </div>
                      <div
                        className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${
                          formData.coverageLevel === level.value
                            ? "border-primary bg-primary"
                            : "border-zinc-300"
                        }`}
                      >
                        {formData.coverageLevel === level.value && (
                          <svg
                            className="h-4 w-4 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={3}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        )}
                      </div>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {level.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-sm text-zinc-600"
                        >
                          <svg
                            className="h-4 w-4 text-secondary flex-shrink-0"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Navigation buttons */}
          <div className="mt-8 flex items-center justify-between">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="rounded-lg border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 transition-colors"
              >
                Back
              </button>
            ) : (
              <div />
            )}
            {step < steps.length - 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                disabled={!canProceed()}
                className="rounded-lg bg-primary px-8 py-3 text-sm font-semibold text-white hover:bg-primary-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Continue
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!canProceed()}
                className="rounded-lg bg-secondary px-8 py-3 text-sm font-semibold text-white hover:bg-secondary-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Get My Quote
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
