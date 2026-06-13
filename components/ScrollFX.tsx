"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ScrollFX() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Parallax for elements marked with data-parallax
    const parallaxEls = document.querySelectorAll<HTMLElement>("[data-parallax]");
    const parallaxAnims = parallaxEls.map((el) => {
      const speed = parseFloat(el.dataset.parallax || "0.2");
      return gsap.to(el, {
        yPercent: speed * 100,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement || el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    // Fade-up reveal for elements marked with .gsap-fade
    const fadeEls = document.querySelectorAll<HTMLElement>(".gsap-fade");
    const fadeAnims = fadeEls.map((el) =>
      gsap.fromTo(
        el,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      )
    );

    return () => {
      [...parallaxAnims, ...fadeAnims].forEach((anim) => anim.scrollTrigger?.kill());
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return null;
}
