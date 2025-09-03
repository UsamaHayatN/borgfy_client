// components/EvolutionJourney.tsx
"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function EvolutionJourney() {
  const headingRef = useRef(null);
  const countersRef = useRef<(HTMLHeadingElement | null)[]>([]);

  useEffect(() => {
    // Animate heading
    if (headingRef.current) {
      const split = new SplitText(headingRef.current, { type: "words" });
      gsap.from(split.words, {
        opacity: 0,
        y: 40,
        duration: 0.9,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: { trigger: headingRef.current, start: "top 80%" },
      });
    }

    // Animate numbers (count up)
    countersRef.current.forEach((el) => {
      if (!el) return;
      const finalValue = parseInt(el.dataset.value || "0");
      gsap.fromTo(
        el,
        { innerText: 0 },
        {
          innerText: finalValue,
          duration: 2,
          snap: { innerText: 1 },
          ease: "power1.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
          },
          onUpdate: function () {
            el.innerText = Math.floor(Number(el.innerText)).toString() + "+";
          },
        }
      );
    });
  }, []);

  return (
    <section className="w-full bg-[#FAF9F6] text-black py-20">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Heading */}
        <h2
          ref={headingRef}
          className="text-5xl lg:text-6xl font-serif italic font-semibold text-left mb-16"
        >
          Evolution <span className="not-italic font-normal">Journey</span>
        </h2>

        {/* Timeline Section */}
        <div className="flex w-full min-h-[420px] border border-gray-200">
          {/* Today */}
          <div className="flex-[2.4] relative flex flex-col justify-center text-white overflow-hidden">
            {/* Background Image */}
            <Image
              src="/assets/bg-image-journey.png"
              alt="Background"
              fill
              className="object-cover object-left-top"
              priority
            />

            {/* Foreground Image with gradient */}
            <Image
              src="/assets/journey-image.png"
              alt="Today"
              fill
              className="object-contain object-left-top opacity-90"
              priority
            />

            {/* Content */}
            <div className="relative z-10 max-w-[440px] p-12">
              <h3 className="text-4xl lg:text-5xl font-bold mb-4">Today</h3>
              <p className="text-2xl lg:text-3xl italic mb-8">
                Impact in Action
              </p>
              <p className="text-lg lg:text-xl leading-relaxed">
                Launched 3+ startups across diverse verticals and empowered 40+
                clients with tailored tech and product solutions.
              </p>
            </div>
          </div>

          {/* 2024 */}
          <div className="flex-[0.9] min-w-[240px] border border-gray-300 flex flex-col items-start px-8 py-12 text-black bg-white">
            <h3 className="text-3xl lg:text-4xl font-bold mb-6">2024</h3>
            <p className="text-lg lg:text-2xl font-medium mt-auto">
              From Services to Ventures studio
            </p>
          </div>

          {/* 2021 */}
          <div className="flex-[0.9] min-w-[240px] border border-gray-300 flex flex-col items-start px-8 py-12 text-black bg-white">
            <h3 className="text-3xl lg:text-4xl font-bold mb-6">2021</h3>
            <p className="text-lg lg:text-2xl font-medium mt-auto">
              The Beginning
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-4 w-full text-white mt-20">
          <div className="bg-[#0B5D47] p-8 text-left">
            <p className="text-xl lg:text-2xl">Ventures Launched</p>
            <h3
              ref={(el) => { countersRef.current[0] = el; }}
              data-value="6"
              className="text-5xl lg:text-7xl mt-15 font-bold"
            >
              0+
            </h3>
          </div>
          <div className="bg-[#1747A3] p-8 text-left">
            <p className="text-xl lg:text-2xl">Ideas Evaluated</p>
            <h3
              ref={(el) => { countersRef.current[1] = el; }}
              data-value="40"
              className="text-5xl lg:text-7xl mt-14 font-bold"
            >
              0+
            </h3>
          </div>
          <div className="bg-[#6D28D9] p-8 text-left">
            <p className="text-xl lg:text-2xl">Projects Delivered</p>
            <h3
              ref={(el) => { countersRef.current[2] = el; }}
              data-value="30"
              className="text-5xl lg:text-7xl mt-14 font-bold"
            >
              0+
            </h3>
          </div>
          <div className="bg-[#A16207] p-8 text-left">
            <p className="text-xl lg:text-2xl">Countries Served</p>
            <h3
              ref={(el) => { countersRef.current[3] = el; }}
              data-value="10"
              className="text-5xl lg:text-7xl mt-14 font-bold"
            >
              0+
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
