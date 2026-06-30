import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { ClientLogosSection } from "@/components/sections/ClientLogosSection";
import { ExperiencesSection } from "@/components/sections/ExperiencesSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Hero } from "@/components/sections/Hero";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { SolutionSection } from "@/components/sections/SolutionSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ClientLogosSection />
        <ProblemSection />
        <SolutionSection />
        <BeforeAfterSection />
        <ExperiencesSection />
        <FeaturesSection />
        <ProcessSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
