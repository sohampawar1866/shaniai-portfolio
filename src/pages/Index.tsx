import { useState, useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import FeaturedWorksSection from "@/components/FeaturedWorksSection";
import SkillsSection from "@/components/SkillsSection";

import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import illustration from "@/assets/illustration.png";
import loader from "@/assets/loader.svg";

const Index = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadResources = async () => {
      try {
        const img = new Image();
        img.src = illustration;

        // Promise 1: Wait for illustration to be ready to paint
        // decode() is better than onload as it waits for the image to be decompressed
        const imageLoadPromise = img.decode()
          .catch(() => {
            // Fallback for browsers that don't support decode or if it fails
            return new Promise((resolve) => {
              if (img.complete) resolve(true);
              else {
                img.onload = () => resolve(true);
                img.onerror = () => resolve(true);
              }
            });
          });

        // Promise 2: Minimum loader visibility (e.g., 2 seconds)
        // This prevents a jarring "flash" of the loader on fast connections
        // and gives the user time to register the branding
        const minWaitPromise = new Promise((resolve) => setTimeout(resolve, 2000));

        await Promise.all([imageLoadPromise, minWaitPromise]);
        setLoaded(true);
      } catch (error) {
        console.error("Resource loading failed", error);
        setLoaded(true); // Fail safe: show content anyway
      }
    };

    loadResources();
  }, []);

  if (!loaded) {
    return (
      <div className="fixed inset-0 z-50 bg-background flex items-center justify-center">
        <img src={loader} alt="Loading..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground animate-in fade-in duration-700">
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
