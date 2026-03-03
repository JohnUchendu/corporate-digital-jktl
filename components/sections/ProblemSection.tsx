import { Card } from "@/components/common/Card";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { AlertCircle } from "lucide-react";

export function ProblemSection() {
  const problems = [
    {
      title: "Your Website Doesn't Reflect Your Market Position",
      description:
        "Even established firms have generic, outdated digital presences. Prospects assume commodity if your site looks like it was built in 2015.",
      impact: "You lose ₦10M+ contracts annually to competitors with stronger positioning",
    },
    {
      title: "You Have No System to Convert Corporate Inquiries Into Contracts",
      description:
        "Prospects contact you, but your sales process is ad-hoc. No structured follow-up, no qualification, inconsistent messaging.",
      impact: "60% of qualified opportunities never convert",
    },
    {
      title: "Your Digital Presence Doesn't Support Your Tender Bids",
      description:
        "When you submit tenders, your website and digital presence work against you. You look smaller and less credible than you actually are.",
      impact: "You lose bids to firms that aren't better, just more strategic",
    },
  ];

  return (
    <Section background="navy" id="problems">
      <Container>
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why your current digital presence is costing you contracts
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl">
            Three critical gaps that established firms overlook.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <Card key={index} hover>
              <div className="mb-6">
                <AlertCircle size={40} className="text-corporate-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3">{problem.title}</h3>
              <p className="text-gray-400 mb-6">{problem.description}</p>
              <div className="pt-4 border-t border-corporate-slate">
                <p className="text-sm text-corporate-accent font-semibold">
                  Impact: {problem.impact}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
