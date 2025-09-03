"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import CTA from "./CTA";

// Import Lucide icons
import { Linkedin, Instagram, Facebook, Twitter, Dribbble } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Footer() {
  const ctaRef = useRef<HTMLHeadingElement>(null);
  const quickLinksRef = useRef<HTMLUListElement>(null);
  const venturesRef = useRef<HTMLUListElement>(null);
  const socialsRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (ctaRef.current) {
      const split = new SplitText(ctaRef.current, { type: "chars" });
      gsap.from(split.chars, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.04,
        ease: "power2.out",
        scrollTrigger: { trigger: ctaRef.current, start: "top 80%" },
      });
    }

    if (quickLinksRef.current) {
      gsap.from(quickLinksRef.current.children, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: { trigger: quickLinksRef.current, start: "top 80%" },
      });
    }

    if (venturesRef.current) {
      gsap.from(venturesRef.current.children, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: { trigger: venturesRef.current, start: "top 80%" },
      });
    }

    if (socialsRef.current) {
      gsap.from(socialsRef.current.children, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: { trigger: socialsRef.current, start: "top 80%" },
      });
    }
  }, []);

  return (
    <footer
      className="relative text-white bg-cover bg-center overflow-hidden min-h-[1100px]"
      style={{ backgroundImage: "url('/assets/bg-image-journey.png')" }}
    >
      {/* CTA Section */}
      <CTA />

      {/* Footer Content */}
      <div className="pt-36 pb-60 px-6 relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* CTA Column */}
          <div>
            <h4 ref={ctaRef} className="font-bold text-xl mb-4">
              Be the viewer <br /> or <br /> Be the changer
            </h4>
            <p className="text-gray-300">It&apos;s your choice</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">QUICK LINKS</h4>
            <ul ref={quickLinksRef} className="space-y-2 text-gray-300">
              <li>
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/success-stories"
                  className="hover:text-white transition"
                >
                  Success Stories
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Ventures */}
          <div>
            <h4 className="font-bold mb-4">OUR VENTURES</h4>
            <ul ref={venturesRef} className="space-y-2 text-gray-300">
              <li>Job Scout</li>
              <li>Healslot</li>
              <li>Waynaa</li>
              <li>Preneuray</li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="font-bold mb-4">CONNECT WITH US</h4>
            <ul ref={socialsRef} className="flex flex-col gap-2 text-gray-300">
              <li className="flex items-center gap-2 hover:text-white transition">
                <Linkedin size={18} />
                <Link href="https://linkedin.com">LinkedIn</Link>
              </li>
              <li className="flex items-center gap-2 hover:text-white transition">
                <Instagram size={18} />
                <Link href="https://instagram.com">Instagram</Link>
              </li>
              <li className="flex items-center gap-2 hover:text-white transition">
                <Facebook size={18} />
                <Link href="https://facebook.com">Facebook</Link>
              </li>
              <li className="flex items-center gap-2 hover:text-white transition">
                <Twitter size={18} />
                <Link href="https://x.com">X (Twitter)</Link>
              </li>
              <li className="flex items-center gap-2 hover:text-white transition">
                <Dribbble size={18} />
                <Link href="https://dribbble.com">Dribbble</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="flex flex-col md:flex-row justify-between items-center w-full text-sm text-gray-300">
          <p>© 2025 Borgfy</p>
          <ul className="flex space-x-6 mt-4 md:mt-0">
            <li>
              <Link href="/privacy" className="hover:text-white transition">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white transition">
                Terms & Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Big Background Logo Text (Half Visible) */}
      <h1
        className="absolute -bottom-[125px] left-1/2 transform -translate-x-1/2
      font-[700] font-['Plus_Jakarta_Sans'] 
      text-[270.74px] leading-[270px] 
      text-white opacity-40 whitespace-nowrap pointer-events-none 
      drop-shadow-[0_0_40px_rgba(255,255,255,0.7)]"
      >
        BORGFY
      </h1>
    </footer>
  );
}
