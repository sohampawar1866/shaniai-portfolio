interface FloatingCubeProps {
  size?: number;
  className?: string;
  hideOnMobile?: boolean;
  variant?: "default" | "slow" | "reverse";
}

const FloatingCube = ({ size = 40, className = "", variant = "default", hideOnMobile = false }: FloatingCubeProps) => {
  const animClass =
    variant === "slow" ? "animate-float-slow" : variant === "reverse" ? "animate-float-reverse" : "animate-float";

  return (
    <div
      className={`absolute border-2 border-primary rounded-lg opacity-20 ${hideOnMobile ? "hidden md:block" : ""} ${animClass} ${className}`}
      style={{
        width: size,
        height: size,
      }}
    />
  );
};

export default FloatingCube;
