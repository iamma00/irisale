import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const animations = {
  /**
   * Fade in animation
   */
  fadeIn: (element: string | HTMLElement, duration = 0.6) => {
    return gsap.from(element, {
      opacity: 0,
      duration,
      ease: "power2.out",
    });
  },

  /**
   * Slide up animation
   */
  slideUp: (element: string | HTMLElement, duration = 0.6) => {
    return gsap.from(element, {
      opacity: 0,
      y: 30,
      duration,
      ease: "power2.out",
    });
  },

  /**
   * Stagger grid animation
   */
  staggerGrid: (
    container: string | HTMLElement,
    itemSelector: string,
    duration = 0.6,
    staggerAmount = 0.1,
  ) => {
    return gsap.from(
      `${container instanceof HTMLElement ? "" : container + " "}${itemSelector}`,
      {
        opacity: 0,
        y: 30,
        duration,
        stagger: staggerAmount,
        ease: "power2.out",
      },
    );
  },

  /**
   * Scroll reveal animation with ScrollTrigger
   */
  scrollReveal: (element: string | HTMLElement, duration = 0.8) => {
    return gsap.from(element, {
      scrollTrigger: {
        trigger: element,
        start: "top center+=100",
        end: "top center-=100",
        toggleActions: "play none none none",
        markers: false,
      },
      opacity: 0,
      y: 50,
      duration,
      ease: "power2.out",
    });
  },

  /**
   * Page transition - fade out
   */
  pageTransitionOut: (duration = 0.4) => {
    return gsap.to("main", {
      opacity: 0,
      duration,
      ease: "power2.in",
    });
  },

  /**
   * Page transition - fade in
   */
  pageTransitionIn: (duration = 0.4) => {
    return gsap.from("main", {
      opacity: 0,
      duration,
      ease: "power2.out",
    });
  },

  /**
   * Hover scale animation
   */
  hoverScale: (element: string | HTMLElement, scale = 1.05, duration = 0.3) => {
    gsap.from(element, {
      scale: 1,
      duration,
      ease: "power2.out",
      paused: true,
    });

    if (typeof element === "string") {
      document.querySelectorAll(element).forEach((el) => {
        el.addEventListener("mouseenter", () => {
          gsap.to(el, { scale, duration, ease: "power2.out" });
        });
        el.addEventListener("mouseleave", () => {
          gsap.to(el, { scale: 1, duration, ease: "power2.out" });
        });
      });
    } else {
      element.addEventListener("mouseenter", () => {
        gsap.to(element, { scale, duration, ease: "power2.out" });
      });
      element.addEventListener("mouseleave", () => {
        gsap.to(element, { scale: 1, duration, ease: "power2.out" });
      });
    }
  },
};

/**
 * Prefers reduced motion - checks system accessibility setting
 */
export const prefersReducedMotion = () => {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};
