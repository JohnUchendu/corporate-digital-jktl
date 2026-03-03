"use client";

import { useState } from "react";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "How is this different from hiring a web design agency?",
      answer:
        "We're not designers; we're positioning strategists. We start with your market position and competitive strategy, then architect a digital system to support winning contracts. Most web agencies focus on aesthetics. We focus on strategy and conversion.",
    },
    {
      question: "What if we already have a website?",
      answer:
        "Most established firms have outdated websites that don't reflect their actual market position. We audit your current presence and show you exactly which positioning gaps are costing you contracts.",
    },
    {
      question: "This sounds expensive. What's the ROI?",
      answer:
        "Our clients typically win 2-3 additional contracts annually worth ₦5M–₦15M each. If a positioning strategy costs ₦4M and generates ₦15M in new revenue, the ROI is clear. We only work with firms where contract value justifies the investment.",
    },
    {
      question: "How long does this take?",
      answer:
        "The full StrategyVault™ system typically takes 4-6 months for implementation. Most clients see results (increased inbound inquiries, better qualification) within 60-90 days.",
    },
    {
      question: "Do you handle the execution or just the strategy?",
      answer:
        "We handle everything: strategy, content, technical implementation, and ongoing optimization. Your team executes the sales process; we architect and maintain the system.",
    },
    {
      question: "How do we know you understand our market?",
      answer:
        "We've worked with established firms across law, Automobile, consulting, and institutions. We understand your buyer, your competitive landscape, your tender processes, and your decision-making dynamics.",
    },
  ];

  return (
    <Section id="faq">
      <Container>
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl">
            Everything established firms need to know about strategic positioning.
          </p>
        </div>

        <div className="max-w-3xl space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-corporate-slate rounded-lg overflow-hidden"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full px-6 py-4 flex justify-between items-center hover:bg-corporate-navy transition"
              >
                <h3 className="font-semibold text-left text-white">
                  {faq.question}
                </h3>
                <ChevronDown
                  size={20}
                  className={`flex-shrink-0 text-corporate-accent transition duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 py-4 bg-corporate-navy border-t border-corporate-slate">
                  <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
