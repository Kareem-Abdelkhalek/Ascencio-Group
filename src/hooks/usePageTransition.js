import { useRef } from "react";
import { gsap } from "gsap";

export const usePageTransition = () => {
  const overlayRef = useRef(null);

  const triggerTransition = (callback) => {
    const overlay = document.getElementById("page-transition-overlay");
    if (!overlay) {
      if (callback) callback();
      return;
    }

    const tl = gsap.timeline();

    tl.set(overlay, { yPercent: 100, display: "flex" })
      .to(overlay, {
        yPercent: 0,
        duration: 0.5,
        ease: "power4.inOut",
      })
      .add(() => {
        if (callback) callback();
      })
      .to(overlay, {
        yPercent: -100,
        duration: 0.6,
        ease: "power4.inOut",
        onComplete: () => {
          gsap.set(overlay, { display: "none", yPercent: 100 });
        },
      });
  };

  return { triggerTransition };
};
