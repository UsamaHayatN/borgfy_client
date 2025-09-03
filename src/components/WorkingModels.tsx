// components/WorkingModels.tsx
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function WorkingModels() {
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (headingRef.current) {
      const split = new SplitText(headingRef.current, { type: "words" });
      gsap.from(split.words, {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.05,
        ease: "power3.out",
        scrollTrigger: { trigger: headingRef.current, start: "top 85%" },
      });
    }
  }, []);

  return (
    <section className="w-full bg-white text-black py-20 flex justify-center">
      <div className="w-[1210px]">
        {/* Heading */}
        <h2 ref={headingRef} className="text-5xl font-bold text-center mb-12">
          Working Models
        </h2>

        {/* Grid 3x2 */}
        <div className="grid grid-cols-3 grid-rows-2 gap-0">
          {/* Row 1 */}
          <div className="w-[403.36px] h-[222px] relative">
            <Image
              src="/assets/working-models-1.jpg"
              alt="Working model 1"
              fill
              className="object-cover  "
            />
          </div>

          <div className="w-[403.36px] h-[222px] bg-blue-900 text-white p-6 flex flex-col items-center justify-center text-center">
            <h3 className="text-xl font-semibold mb-2">
              Technology Partnering
            </h3>
            <p className="text-base">
              Delivering SaaS, AI platforms, and mobile apps.
            </p>
          </div>

          <div className="w-[403.36px] h-[222px] relative">
            <Image
              src="/assets/working-models-2.jpg"
              alt="Working model 2"
              fill
              className="object-cover  "
            />
          </div>

          {/* Row 2 */}
          <div className="w-[403.36px] h-[222px] bg-blue-900 text-white p-6 flex flex-col items-center justify-center text-center">
            <h3 className="text-xl font-semibold mb-2">Venture Creation</h3>
            <p className="text-base">
              Co-building startups from concept to scalable success.
            </p>
          </div>

          <div className="w-[403.36px] h-[222px] relative">
            <Image
              src="/assets/working-models-3.jpg"
              alt="Working model 3"
              fill
              className="object-cover  "
            />
          </div>

          <div className="w-[403.36px] h-[222px] bg-blue-900 text-white p-6 flex flex-col items-center justify-center text-center">
            <h3 className="text-xl font-semibold mb-2">Advisory & Growth</h3>
            <p className="text-base">
              Guiding ventures with strategy and execution.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
