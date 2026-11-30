"use client";

import { useState } from "react";
import { PlusIcon } from "lucide-react";
import { DUMMY_FAQS } from "@/app/assets/assets";

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="flex items-center justify-center bg-[#FAFAFA] px-4 py-12">
      <div className="w-full max-w-3xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-medium tracking-wider text-slate-900">
            FAQs
          </p>
          <h2 className="text-3xl font-medium text-zinc-800">
            Everything you need to know
          </h2>
        </div>

        <div className="space-y-4">
          {DUMMY_FAQS.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="overflow-hidden rounded-lg border border-zinc-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  className="flex w-full items-center justify-between p-4 text-left transition-colors hover:bg-zinc-50"
                >
                  <span className="pr-4 text-sm text-zinc-800">
                    {faq.question}
                  </span>
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-black/5">
                    <PlusIcon
                      className={`size-4 text-black/40 transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </span>
                </button>

                <div
                  id={`faq-panel-${index}`}
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-4 text-sm font-light leading-relaxed text-zinc-600">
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
};

export default FaqSection;
