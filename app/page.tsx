import { Hero } from "@/components/sections/Hero";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { FrameworkSection } from "@/components/sections/FrameworkSection";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { CTASection } from "@/components/sections/CTASection";
import { FAQSection } from "@/components/sections/FAQSection";

export const metadata = {
  title:
    "Corporate Digital Positioning Consultancy | JK Technology Limited System",
  description:
    "Position your established Nigerian firm for competitive advantage through strategic digital architecture. We architect authority systems that win contracts.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <ProblemSection />
      <FrameworkSection />
      <PackagesSection />
      <CTASection />
      <FAQSection />
    </>
  );
}
