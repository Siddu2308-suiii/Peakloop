import { Preloader } from "@/components/Preloader";
import { CustomCursor } from "@/components/CustomCursor";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { ApproachSection } from "@/components/sections/ApproachSection";
import { WhyPeakLoopSection } from "@/components/sections/WhyPeakLoopSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <Preloader />
      <CustomCursor />
      <Navbar />
      <main id="main-content" className="bg-[#0E0E10] text-zinc-100">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <PortfolioSection />
        <ApproachSection />
        <WhyPeakLoopSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}

