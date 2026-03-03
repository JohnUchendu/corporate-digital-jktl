import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <Section background="accent">
      <Container className="text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to position your firm for competitive advantage?
        </h2>

        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Schedule a confidential 45-minute strategy call to discuss your
          positioning challenges and opportunities.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
          <Button size="lg" href="/strategy-call">
            Book Your Strategy Call
            <ArrowRight className="ml-2" size={20} />
          </Button>
        </div>

        <p className="text-sm text-gray-400">
          Free. Confidential. No sales pitch. Just strategic insights.
        </p>
      </Container>
    </Section>
  );
}
