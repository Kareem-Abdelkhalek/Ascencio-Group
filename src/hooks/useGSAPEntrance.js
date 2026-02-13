import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const useGSAPEntrance = (options = {}) => {
  const sectionRef = useRef(null);
  const {
    stagger = 0.1,
    duration = 0.5,
    yOffset = 20,
    start = "top 80%",
  } = options;

  useEffect(() => {
    const ctx = gsap.context((self) => {
      // Find all elements with the '.animate' class inside this section
      const targets = self.selector(".animate");

      if (targets.length === 0) return;

      gsap.from(targets, {
        opacity: 0,
        y: yOffset,
        duration: duration,
        stagger: stagger,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: start,
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [stagger, duration, yOffset, start]);

  return sectionRef;
};
