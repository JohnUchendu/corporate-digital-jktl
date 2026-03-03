"use client";

import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <Section className="relative overflow-hidden" id="hero">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-corporate-accent to-transparent" />
      </div>

      <Container className="relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center min-h-[600px]">
          <div className="space-y-6 animate-slide-up">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Your digital presence determines your market position.
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed max-w-lg">
              We position established Nigerian enterprises for competitive
              advantage. Not through incremental updates. Through strategic
              digital architecture that wins bigger contracts.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" href="/strategy-call">
                Strategy Call (₦0)
                <ArrowRight className="ml-2" size={20} />
              </Button>
              <Button size="lg" variant="outline" href="#packages">
                See Packages
              </Button>
            </div>

            <p className="text-sm text-gray-500 pt-4">
              Free. Confidential. 45 minutes.
            </p>
          </div>

          <div className="hidden md:block">
            <div className="bg-corporate-navy rounded-lg border border-corporate-slate p-8 aspect-square flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">📊</div>
                <p className="text-gray-400">Strategic Positioning System</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
