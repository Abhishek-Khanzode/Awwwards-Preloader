"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function Preloader() {
  const container = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const counter = { value: 0 };

      const tl = gsap.timeline();

      // Counter Animation
      tl.to(counter, {
        value: 100,
        duration: 3,
        ease: "power2.inOut",
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent =
              Math.floor(counter.value) + "%";
          }
        },
      });

      // Counter Hide
      tl.to(".counter", {
        opacity: 0,
        duration: 0.5,
      });

      // Curtains Open
      tl.to(
        ".loader-top",
        {
          yPercent: -100,
          duration: 1.4,
          ease: "power4.inOut",
        },
        "-=0.2"
      );

      tl.to(
        ".loader-bottom",
        {
          yPercent: 100,
          duration: 1.4,
          ease: "power4.inOut",
        },
        "<"
      );

      // Hero Animation Starts Here
      tl.from(
        ".hero-title",
        {
          y: 200,
          opacity: 0,
          stagger: 0.08,
          duration: 1.4,
          ease: "power4.out",
        },
        "-=0.7"
      );

      tl.from(
        ".hero-text",
        {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
        },
        "-=1"
      );

      // Remove Loader
      tl.to(
        container.current,
        {
          opacity: 0,
          pointerEvents: "none",
          duration: 0.2,
        },
        "-=1.2"
      );
    },
    { scope: container }
  );

  return (
    <div
      ref={container}
      className="fixed inset-0 z-[99999] overflow-hidden"
    >
      <div className="loader-top absolute top-0 left-0 h-1/2 w-full bg-white" />

      <div className="loader-bottom absolute bottom-0 left-0 h-1/2 w-full bg-white" />

      <div className="absolute inset-0 flex items-center justify-center">
        <h1
          ref={counterRef}
          className="counter text-[12vw] font-black text-black"
        >
          0%
        </h1>
      </div>
    </div>
  );
}