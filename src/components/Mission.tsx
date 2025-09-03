// components/Mission.tsx
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Mission() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const cardsRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Section fade-in
    if (sectionRef.current) {
      gsap.from(sectionRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 85%" },
      });
    }

    // Heading split animation
    if (headingRef.current) {
      const split = new SplitText(headingRef.current, { type: "chars" });
      gsap.from(split.chars, {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.05,
        ease: "power3.out",
        scrollTrigger: { trigger: headingRef.current, start: "top 80%" },
      });
    }

    // Cards stagger in
    if (cardsRef.current) {
      gsap.from(cardsRef.current.children, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: { trigger: cardsRef.current, start: "top 85%" },
      });
    }

    // Image reveal (scale + fade + slide-in)
    if (imageRef.current) {
      gsap.from(imageRef.current, {
        opacity: 0,
        x: -60,
        scale: 1.05,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: imageRef.current, start: "top 85%" },
      });
    }
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-white text-black py-20">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 lg:gap-8">
        {/* Image Section (on the left this time) */}
        <div className="flex-1 flex justify-start">
          <div
            ref={imageRef}
            className="relative w-[604px] h-[633px] rounded-tr-[16px] rounded-br-[16px] overflow-hidden"
          >
            <Image
              src="/assets/ourr-mission.jpg"
              alt="Mission"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Text Content */}
        <div className="px-6 lg:px-80 flex-1">
          <div className="w-full flex flex-col space-y-10">
            <h2
              ref={headingRef}
              className="text-6xl font-serif italic font-bold leading-tight"
            >
              Mission
            </h2>
            <p className="text-xl">
              We build ventures that solve real problems, generate business, and
              create jobs.
            </p>

            {/* Cards Section */}
            <div
              ref={cardsRef}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              <div>
                <h3 className="text-xl font-semibold mb-3 flex flex-col items-start">
                  <span className="text-2xl mb-1">🎯</span>
                  What We Solve
                </h3>
                <p className="text-gray-700 text-base">
                  Real human and market needs.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3 flex flex-col items-start">
                  <span className="text-2xl mb-1">🛠️</span>
                  What We Build
                </h3>
                <p className="text-gray-700 text-base">
                  Scalable, revenue-generating or employment-creating ventures.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3 flex flex-col items-start">
                  <span className="text-2xl mb-1">🌱</span>
                  What We Deliver
                </h3>
                <p className="text-gray-700 text-base">
                  Sustainable growth and real-world impact.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
