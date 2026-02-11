import { useEffect, useRef } from "react";

export function useScrollAnimation(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("scroll-visible");
            // Stagger children with data-stagger attribute
            const children = entry.target.querySelectorAll("[data-stagger]");
            children.forEach((child, i) => {
              (child as HTMLElement).style.transitionDelay = `${i * 0.1}s`;
              child.classList.add("scroll-visible");
            });
          } else {
            entry.target.classList.remove("scroll-visible");
            // Reset children
            const children = entry.target.querySelectorAll("[data-stagger]");
            children.forEach((child) => {
              child.classList.remove("scroll-visible");
              (child as HTMLElement).style.transitionDelay = "0s"; // Reset delay so hiding is instant or uniform
            });
          }
        });
      },
      { threshold }
    );

    observer.observe(el);
    // Also observe children that need scroll animation
    el.querySelectorAll(".scroll-hidden, .scroll-left, .scroll-right, .scroll-scale").forEach(
      (child) => observer.observe(child)
    );

    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}
