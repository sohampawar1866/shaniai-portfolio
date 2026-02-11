import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import FloatingCube from "./FloatingCube";

const skills = [
  { name: "MongoDB", devicon: "mongodb", invert: false },
  { name: "Express.js", devicon: "express", invert: true },
  { name: "React", devicon: "react", invert: false },
  { name: "Node.js", devicon: "nodejs", invert: false },
  { name: "JavaScript", devicon: "javascript", invert: false },
  { name: "TypeScript", devicon: "typescript", invert: false },
  { name: "HTML5", devicon: "html5", invert: false },
  { name: "CSS3", devicon: "css3", invert: false },
  { name: "Tailwind CSS", devicon: "tailwindcss", invert: false },
  { name: "Next.js", devicon: "nextjs", invert: true },
  { name: "Git", devicon: "git", invert: false },
  { name: "PostgreSQL", devicon: "postgresql", invert: false },
  { name: "Docker", devicon: "docker", invert: false },
  { name: "Redux", devicon: "redux", invert: false },
  { name: "GitHub", devicon: "github", invert: true },
];

const SkillsSection = () => {
  const sectionRef = useScrollAnimation();

  return (
    <section id="skills" ref={sectionRef} className="relative py-12 md:py-24 overflow-hidden">
      <FloatingCube size={30} className="top-20 right-[20%]" variant="reverse" hideOnMobile />
      <FloatingCube size={45} className="bottom-16 left-[10%]" />

      <div className="container mx-auto px-6 md:px-16">
        <h2 className="scroll-hidden text-3xl md:text-5xl font-bold font-display mb-4 text-center">
          My <span className="text-primary">Skills</span>
        </h2>
        <p className="scroll-hidden text-muted-foreground mb-12 text-lg text-center">
          Technologies I work with
        </p>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 md:gap-6 max-w-4xl mx-auto">
          {skills.map((skill, i) => (
            <div
              key={i}
              data-stagger
              className="scroll-scale group flex flex-col items-center gap-3 p-4 md:p-6 bg-card rounded-xl border border-border hover:border-primary/50 hover:bg-secondary transition-all duration-300 cursor-default"
            >
              <img
                src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${skill.devicon}/${skill.devicon}-original.svg`}
                alt={skill.name}
                className={`w-10 h-10 md:w-12 md:h-12 group-hover:scale-110 transition-transform duration-300 ${skill.invert ? "invert brightness-200" : ""}`}
                onError={(e) => {
                  // Fallback to plain variant if original doesn't exist
                  const target = e.currentTarget;
                  if (!target.src.includes("-plain")) {
                    target.src = `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${skill.devicon}/${skill.devicon}-plain.svg`;
                  }
                }}
              />
              <span className="text-xs md:text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors text-center">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
