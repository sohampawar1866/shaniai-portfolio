import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import FeaturedWorksSection from "@/components/FeaturedWorksSection";
import SkillsSection from "@/components/SkillsSection";

import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Outer padding area - pure dark background */}
      {/* Outer padding area - pure dark background 
      <div className="fixed inset-0 bg-background z-40 pointer-events-none" />
      */}
      {/* Orange border frame that clips content */}
      <div className="relative z-0 mx-2 md:mx-4 my-2 md:my-4 border border-primary/20 rounded-2xl overflow-hidden min-h-[calc(100vh-1rem)] md:min-h-[calc(100vh-2rem)]">
        <HeroSection />
        <AboutSection />
        <FeaturedWorksSection />
        <SkillsSection />
        <ContactSection />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
