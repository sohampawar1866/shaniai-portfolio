import { ExternalLink } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import FloatingCube from "./FloatingCube";

import hooksmithImg from "@/assets/projects/hooksmith.png";
import sentinelImg from "@/assets/projects/sentinel.png";

const projects = [
  {
    title: "IIITN Campus App",
    description: "A comprehensive campus application for IIIT Nagpur students, streamlining access to our campus's facilites, events and resources.",
    liveUrl: "https://iiitn.shaniai.tech",
    image: null,
  },
  {
    title: "HookSmith",
    description: "A scaffolding tool for Web3 devs - paste your ABI JSON and get a full Next.js project with Wagmi, Viem, RainbowKit, and type-safe custom hooks.",
    liveUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7405501027350831104/",
    image: hooksmithImg,
  },
  {
    title: "SENTINAL",
    description: "AI-powered ocean protection system with real-time pollution & ship detection using computer vision, satellite data, and interactive maps.",
    liveUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7318884776046706691/",
    image: sentinelImg,
  },
];

const FeaturedWorksSection = () => {
  const sectionRef = useScrollAnimation();

  return (
    <section id="works" ref={sectionRef} className="relative py-12 md:py-24 overflow-hidden">
      <FloatingCube size={40} className="top-16 left-[8%]" />
      <FloatingCube size={55} className="bottom-10 right-[12%]" variant="slow" hideOnMobile />

      <div className="container mx-auto px-6 md:px-16">
        <h2 className="scroll-hidden text-3xl md:text-5xl font-bold font-display mb-4">
          Featured <span className="text-primary">Works</span>
        </h2>
        <p className="scroll-hidden text-muted-foreground mb-12 text-lg">
          Some of my recent projects
        </p>

        {/* Mobile Swipe Indicator */}
        <div className="flex md:hidden items-center gap-2 text-muted-foreground text-sm mb-4 animate-pulse">
          <span>Swipe to explore</span>
          <ExternalLink size={14} className="rotate-90" />
        </div>

        {/* Horizontal scroll container */}
        <div className="flex gap-4 md:gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide -mx-6 px-6 md:mx-0 md:px-0">
          {projects.map((project, i) => (
            <div
              key={i}
              data-stagger
              className="scroll-scale w-[85vw] sm:w-[350px] md:w-[400px] h-full flex flex-col snap-center bg-card rounded-xl border border-border overflow-hidden group hover:border-primary/50 transition-all duration-500"
            >
              <div className="h-48 bg-secondary flex items-center justify-center overflow-hidden shrink-0">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="text-muted-foreground text-sm">Project Screenshot</div>
                )}
              </div>

              <div className="p-5 md:p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold font-display mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>
                <div className="mt-auto">
                  <a
                    href={project.liveUrl}
                    className="inline-flex items-center gap-2 text-primary text-sm font-medium hover:gap-3 transition-all duration-300"
                  >
                    View live <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedWorksSection;
