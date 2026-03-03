import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { Check } from "lucide-react";

export function PackagesSection() {
  const packages = [
    {
      name: "Corporate Authority Website",
      level: "",
      description: "For firms ready to establish credibility",
      features: [
        "Market positioning audit and strategy",
        "Authority-focused website architecture",
        "8-12 strategic pages for decision-makers",
        "Case study framework and content",
        "SEO infrastructure",
        "Conversion optimization for strategy calls",
      ],
      bestFor: "Established firms with weak digital presence",
      cta: "Learn More",
    },
    {
      name: "Contract-Ready Digital Upgrade",
      level: "",
      description: "For firms ready to accelerate contracts",
      features: [
        "Everything in Package 1, plus:",
        "Complete digital audit and positioning analysis",
        "Website redesign (positioning-focused)",
        "Authority content system",
        "Sales qualification system",
        "90-day implementation and optimization",
      ],
      bestFor: "Firms losing bids to less capable competitors",
      highlighted: true,
      cta: "Learn More",
    },
    {
      name: "Full Digital Authority System",
      level: "",
      description: "For market leaders committed to dominance",
      features: [
        "Everything in Package 2, plus:",
        "Full StrategyVault™ implementation (all 6 steps)",
        "Proprietary sales qualification framework",
        "Email automation and nurturing",
        "Quarterly strategic reviews",
        "12-month strategic partnership",
      ],
      bestFor: "High-ambition firms pursuing ₦20M+ contracts",
      cta: "Schedule Call",
    },
  ];

  return (
    <Section background="navy" id="packages">
      <Container>
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Three Premium Positioning Packages
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl">
            Choose the strategic investment that aligns with your ambition.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <Card
              key={index}
              className={`flex flex-col ${
                pkg.highlighted ? "border-corporate-accent md:scale-105" : ""
              }`}
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                <p className="text-corporate-accent font-semibold text-lg mb-2">
                  {pkg.level}
                </p>
                <p className="text-gray-400 text-sm">{pkg.description}</p>
              </div>

              <ul className="space-y-3 mb-6 flex-1">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex gap-3 text-sm">
                    <Check
                      size={18}
                      className="text-corporate-accent flex-shrink-0"
                    />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-corporate-slate pt-6 mb-6">
                <p className="text-xs text-gray-500 mb-2">BEST FOR</p>
                <p className="text-sm font-semibold text-white">{pkg.bestFor}</p>
              </div>

              <Button
                href="/strategy-call"
                variant={pkg.highlighted ? "primary" : "outline"}
                fullWidth
              >
                {pkg.cta}
              </Button>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
