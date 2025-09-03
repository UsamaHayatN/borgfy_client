// app/page.tsx
import Hero from "@/components/Hero";
import About from "@/components/About";
import EvolutionJourney from "@/components/EvolutionJourney";
import Vision from "@/components/Vision";
import Mission from "@/components/Mission";
import WorkingModels from "@/components/WorkingModels";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* Instead of fixed layout, stack sections normally */}
      <Hero />
      <About />
      <EvolutionJourney />
      <Vision />
      <Mission />
      <WorkingModels />
      <Footer />
    </main>
  );
}
