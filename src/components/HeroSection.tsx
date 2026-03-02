import { Instagram, Twitter, Github, Linkedin, ChevronDown } from "lucide-react";
import FloatingCube from "./FloatingCube";
import illustration from "@/assets/illustration.png";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Floating cubes - positioned away from text content */}
      <FloatingCube size={40} className="top-[10%] right-[3%] lg:right-[12%]" />
      <FloatingCube size={30} className="top-[18%] right-[20%] lg:right-[30%]" variant="slow" hideOnMobile />
      <FloatingCube size={55} className="bottom-[12%] right-[3%] lg:right-[6%]" variant="reverse" />
      <FloatingCube size={20} className="bottom-[8%] left-[5%]" variant="slow" hideOnMobile />
      <FloatingCube size={35} className="top-[5%] left-[50%] lg:left-[45%]" variant="reverse" hideOnMobile />

      {/* Orange border frame */}
      <div className="absolute inset-4 md:inset-8 border border-primary/30 rounded-2xl pointer-events-none" />

      <div className="container mx-auto px-6 md:px-16 py-12 md:py-20 flex flex-col lg:flex-row items-center gap-8 md:gap-12">
        {/* Left content */}
        <div className="flex-1 z-10">
          {/* Social icons */}
          <div className="flex gap-4 mb-8 animate-[fade-in_0.6s_ease-out_0.2s_both]">
            <span className="text-muted-foreground text-xs md:text-sm tracking-widest uppercase">Hello</span>
            <div className="flex gap-3 ml-4">
              {[
                { icon: Instagram, href: "https://www.instagram.com/sohampawar1866/" },
                { icon: Twitter, href: "https://x.com/SohamPawar1866" },
                { icon: Github, href: "https://github.com/sohampawar1866" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/sohampawar1866/" },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-bold font-display leading-tight mb-6 animate-[fade-in_0.8s_ease-out_0.4s_both]">
            I'm{" "}
            <span className="text-primary">Soham</span>
            <br />
            <span className="text-primary">Pawar</span>
          </h1>

          <p className="text-lg md:text-2xl text-muted-foreground mb-8 font-light animate-[fade-in_0.8s_ease-out_0.6s_both]">
            A Full Stack <span className="text-primary font-medium">MERN</span> Developer
          </p>

          <a
            href="https://buymeacoffee.com/sohampawar"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-primary text-primary px-6 py-2 md:px-8 md:py-3 text-sm md:text-base rounded-lg font-medium hover:bg-primary/10 transition-all duration-300 hover:scale-105 animate-[fade-in_0.8s_ease-out_0.8s_both]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>
            Buy me a coffee
          </a>
        </div>

        <div className="flex-1 flex justify-center animate-[fade-in_1s_ease-out_0.6s_both]">
          <div className="relative w-full max-w-[280px] md:max-w-[500px] aspect-square flex items-center justify-center">
            {/* Decorative circle behind */}
            <div className="absolute w-[80%] h-[80%] bg-primary/20 rounded-full blur-3xl animate-pulse" />

            <img
              src={illustration}
              alt="Developer Illustration"
              className="relative w-full h-full object-contain filter drop-shadow-2xl animate-float-subtle z-10"
            />
          </div>
        </div>
      </div>

      {/* Scroll down indicator */}
      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
        <span className="text-xs tracking-widest uppercase">Scroll down</span>
        <ChevronDown size={20} className="animate-scroll-down" />
      </a>
    </section>
  );
};

export default HeroSection;
