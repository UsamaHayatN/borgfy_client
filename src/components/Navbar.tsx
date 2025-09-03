"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react"; // Lucide icon

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
  const navRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (navRef.current) {
      gsap.from(navRef.current.children, {
        opacity: 0,
        y: -30,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      });
    }
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 w-full bg-black/70 backdrop-blur-md text-white py-4 z-50 shadow-lg"
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Left side: logo + menu items */}
        <div className="flex items-center space-x-8">
          <Image
            src="/assets/logo.png"
            alt="Borgfy"
            width={100}
            height={50}
            className="cursor-pointer hover:scale-105 transition-transform duration-300"
          />
          <ul className="flex space-x-5 mt-2 text-lg font-medium">
            <li>
              <Link
                href="#companies"
                className="hover:text-blue-400 transition"
              >
                Companies
              </Link>
            </li>
            <li>
              <Link href="#about" className="hover:text-blue-400 transition">
                About
              </Link>
            </li>
            <li>
              <Link href="#contact" className="hover:text-blue-400 transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Right side: CTA button */}
        <button className="flex items-center gap-2 bg-blue-600 text-white font-medium px-6 py-2 rounded-full hover:bg-blue-700 transition-transform duration-300 hover:scale-105 shadow-lg">
          Get Connect
          <ArrowRight size={20} />
        </button>
      </div>
    </nav>
  );
}
