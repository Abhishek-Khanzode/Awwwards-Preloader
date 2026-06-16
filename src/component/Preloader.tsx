"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function Preloader() {
  const container = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  useGSAP(
    () => {
      const tl = gsap.timeline();

      tl.to({}, { duration: 1.5 });

      // animate counter from 0 to 100 over the initial delay + first animation
      gsap.to({ value: 0 }, {
        value: 100,
        duration: 2.9,
        ease: "none",
        onUpdate: function () {
          setCount(Math.round(this.targets()[0].value));
        },
        onComplete: () => {
          tl.to(
            ".loader-top",
            {
              yPercent: -100,
              duration: 1.4,
              ease: "power4.inOut",
            }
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

          tl.to(container.current, {
            opacity: 0,
            pointerEvents: "none",
            duration: 0.2,
          });
        }
      });
    },
    { scope: container }
  );

  return (
    <div
      ref={container}
      className="fixed inset-0 z-[99999] overflow-hidden"
    >
      {/* Top Half */}
      <div className="loader-top absolute top-0 left-0 h-1/2 w-full bg-white overflow-hidden flex items-end justify-center">
        <div className="flex items-center gap-4 translate-y-1/2">
          <span className="text-[10vw] font-black uppercase tracking-tight text-black leading-none">{count}%</span>
        </div>
      </div>

      {/* Bottom Half */}
      <div className="loader-bottom absolute bottom-0 left-0 h-1/2 w-full bg-white overflow-hidden flex items-start justify-center">
        <div className="flex items-center gap-4 -translate-y-1/2">
          <span className="text-[10vw] font-black uppercase tracking-tight text-black leading-none">{count}%</span>
        </div>
      </div>
    </div>
  );
}