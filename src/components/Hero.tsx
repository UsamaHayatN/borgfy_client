"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Hero() {
  const taglineRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (taglineRef.current) {
      const split = new SplitText(taglineRef.current, { type: "lines, words" });
      gsap.from(split.words, {
        opacity: 0,
        y: 60,
        duration: 1.4,
        stagger: 0.06,
        ease: "power4.out",
        scrollTrigger: {
          trigger: taglineRef.current,
          start: "top 80%",
        },
      });
    }
  }, []);

  return (
    <section
      className="relative h-screen w-full flex items-end" // vertically align at bottom
      style={{
        backgroundImage: "url('/assets/heroImage.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay gradient for dark effect on left side */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 flex items-end h-full">
        <p
          ref={taglineRef}
          className="text-left text-white italic mb-20"
          style={{
            fontFamily: "Switzer, sans-serif",
            fontWeight: 400,
            fontStyle: "normal",
            fontSize: "68px",
            lineHeight: "80px",
            letterSpacing: "0px",
            verticalAlign: "middle",
          }}
        >
          Startups aren’t enough —
          <br />
          <span style={{ fontStyle: "italic", fontWeight: 400 }}>
            we craft ventures with purpose.
          </span>
        </p>
      </div>
    </section>
  );
}
