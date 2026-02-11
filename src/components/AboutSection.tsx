import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import FloatingCube from "./FloatingCube";

// ============================================================
// PROFILE PHOTO CONFIGURATION
// To use your own photo, uncomment the import below and replace
// the path with your actual image file in src/assets/
// ============================================================
import profilePhoto from "@/assets/profile-photo.png";

const AboutSection = () => {
  const sectionRef = useScrollAnimation();

  return (
    <section id="about" ref={sectionRef} className="relative py-12 md:py-24 overflow-hidden">
      <FloatingCube size={35} className="top-10 right-[8%]" variant="slow" />
      <FloatingCube size={50} className="bottom-20 left-[5%]" variant="reverse" hideOnMobile />

      <div className="container mx-auto px-6 md:px-16">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Photo */}
          <div className="scroll-left flex-shrink-0">
            <img
              src={profilePhoto}
              alt="Soham Pawar"
              className="w-48 h-48 md:w-80 md:h-80 rounded-2xl object-cover border-2 border-primary/40"
            />
          </div>

          {/* Text */}
          <div className="scroll-right flex-1">
            <h2 className="text-3xl md:text-5xl font-bold font-display mb-6 leading-tight">
              I will{" "}
              <span className="text-primary">Design & Develop</span>
              <br />
              the best web applications
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-xl">
              I'm a passionate Full Stack MERN developer with a keen eye for design and a love for
              building scalable, performant web applications. From crafting pixel-perfect UIs with
              React to architecting robust backends with Node.js, Express, and MongoDB - I bring
              ideas to life with clean code and modern technologies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
