"use client";

import { useState } from "react";

const faqs = [
  {
    question: "How fast will my claim be processed?",
    answer:
      "We promise to process all straightforward claims within 48 hours of receiving the required documentation. Our average settlement time is actually 36 hours. For more complex claims, we will keep you informed at every stage and aim to resolve them within 5 working days. You can track your claim status in real time through our online portal or app.",
  },
  {
    question: "What does your Hajj and Umrah cover include?",
    answer:
      "Our specialist Hajj and Umrah cover includes everything in our standard travel insurance, plus additional benefits designed specifically for pilgrimages. This covers Ihram garment replacement, missed departure due to religious obligations, extended medical cover in Saudi Arabia, repatriation, loss of personal belongings at holy sites, and trip curtailment if you are unable to complete the pilgrimage due to illness. We also provide a 24/7 Arabic-speaking helpline.",
  },
  {
    question: "Can I get cover with a pre-existing medical condition?",
    answer:
      "Yes. We do not automatically exclude pre-existing conditions. When you apply for a quote, we will ask you to complete a simple medical screening questionnaire. We assess each case individually and aim to offer cover wherever possible. Conditions such as diabetes, asthma, high blood pressure, and many others are frequently covered at fair premiums. If we cannot offer cover for a specific condition, we will be upfront about it.",
  },
  {
    question: "How does family cover work and what does it cost?",
    answer:
      "Our family plans cover two adults and up to four dependent children (under 18, or under 23 if in full-time education) under a single policy. Children are included at no extra cost. You get one policy document, one point of contact, and one simple claims process for the whole family. Family cover is available on all our trip types, including single trip, annual multi-trip, and Hajj/Umrah pilgrimages.",
  },
  {
    question: "Is Wire Travel regulated by the FCA?",
    answer:
      "Yes. Wire Travel is a trading name of Zayn Productions Ltd (Company No. 16892199), which is authorised and regulated by the Financial Conduct Authority (FCA). This means your policy is backed by the Financial Services Compensation Scheme (FSCS) and you have access to the Financial Ombudsman Service if you are ever unhappy with our service. You can verify our FCA registration on the FCA Register.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
            Common Questions
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-zinc-600">
            Straightforward answers to the things our customers ask most.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-zinc-200 overflow-hidden transition-shadow hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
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
    </section>
  );
}
