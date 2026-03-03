import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { CheckCircle } from "lucide-react";

export function FrameworkSection() {
  const steps = [
    {
      number: "1",
      title: "Market Position Audit",
      description:
        "Deep analysis of your competitive positioning, market gaps, and advantage.",
      outcome: "Strategic clarity on how to position your firm",
    },
    {
      number: "2",
      title: "Authority Architecture Design",
      description:
        "We design your complete digital positioning system and strategic framework.",
      outcome: "Clear blueprint for how prospects perceive your firm",
    },
    {
      number: "3",
      title: "Digital Credibility System",
      description:
        "Build your authority presence through case studies and strategic content.",
      outcome: "Prospects trust your positioning before the sales call",
    },
    {
      number: "4",
      title: "Buyer Journey Architecture",
      description:
        "Map and structure your entire sales process digitally, from awareness to contract.",
      outcome: "Qualified prospects move through your sales funnel systematically",
    },
    {
      number: "5",
      title: "Conversion Infrastructure",
      description:
        "Build your sales systems: qualification, nurturing, follow-up automation.",
      outcome: "Sales efficiency increases 3-5x",
    },
    {
      number: "6",
      title: "Authority Maintenance & Growth",
      description:
        "Ongoing positioning optimization and market leadership positioning.",
      outcome: "Sustainable competitive advantage",
    },
  ];

  return (
    <Section id="framework">
      <Container>
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            The StrategyVault™ System
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl">
            A 6-step architecture that transforms how corporate prospects
            perceive your firm.
          </p>
        </div>

        <div className="space-y-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex gap-6 pb-8 border-b border-corporate-slate last:border-b-0"
            >
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-corporate-accent text-corporate-dark font-bold text-lg">
                  {step.number}
                </div>
              </div>

              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">{step.title}</h3>
                <p className="text-gray-400 mb-4">{step.description}</p>
                <div className="flex items-start gap-2 text-corporate-accent">
                  <CheckCircle size={20} className="flex-shrink-0 mt-0.5" />
                  <p className="text-sm font-semibold">{step.outcome}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
