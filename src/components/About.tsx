"use client";

import Image from "next/image";

export default function About() {
  return (
    <section className="min-h-screen py-16 bg-white text-black">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Top Section - Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-12 mb-16">
          {/* Left Column - About Us Heading */}
          <div className="flex items-start">
            <h1 className="text-5xl lg:text-6xl font-bold tracking-wide leading-tight">
              ABOUT US
            </h1>
          </div>

          {/* Right Column - Description Text */}
          <div className="flex items-start">
            <p className="text-base lg:text-lg leading-relaxed text-gray-700">
              At Borgfy, we believe the future belongs to products that bring
              peace of mind, happiness, and a sense of relaxation to
              people&apos;s lives. We don&apos;t just build startups — we create
              solutions for deep human pain points, ensuring every venture we
              launch adds value to life, creates opportunities, and makes the
              world better.
            </p>
          </div>
        </div>

        {/* Images Section */}
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-8 items-end mb-16">
          {/* Left Smaller Image */}
          <div className="relative w-full h-64 lg:h-80 overflow-hidden [border-top-right-radius:10%]">
            <Image
              src="/assets/about-us-image.jpg"
              alt="Team Small"
              fill
              className="object-cover"
              style={{
                objectPosition: "left center",
                transform: "scale(2.8) translateX(-6%)",
                transformOrigin: "left center",
              }}
              priority
            />
          </div>

          {/* Right Larger Image */}
          <div className="relative w-full h-96 lg:h-[500px] overflow-hidden [border-top-left-radius:10%]">
            <Image
              src="/assets/about-us-image.jpg"
              alt="Team Large"
              fill
              className="object-cover"
              style={{
                objectPosition: "top center",
                transform: "scale(2.1) translate(-17%, -18%)",
                transformOrigin: "top center",
              }}
              priority
            />
          </div>
        </div>
      </div>

      {/* Founder Quote Section - Full Width */}
      <div className="w-full bg-gradient-to-r from-[#1E40AF] to-[#3B82F6] text-white">
        <div className="container mx-auto px-6 max-w-7xl grid grid-cols-12 gap-6 py-6 lg:py-8 items-center">
          {/* Founder Image */}
          <div className="col-span-12 lg:col-span-2 flex justify-center lg:justify-start">
            <div className="relative w-32 h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden">
              <Image
                src="/assets/owner.png"
                alt="Founder"
                fill
                className="object-cover rounded-full"
                style={{
                  objectPosition: "top center",
                  transform: "scale(1.8) translateY(-15%)",
                  transformOrigin: "top center",
                }}
                priority
              />
            </div>
          </div>

          {/* Quote Content */}
          <div className="col-span-12 lg:col-span-10 text-center lg:text-left mt-4 lg:mt-0">
            <blockquote className="text-lg lg:text-xl italic mb-3 font-light leading-relaxed">
              &quot;Be the viewer or be the changer — it&apos;s your choice.
              Selling peace of mind is the new future.&quot;
            </blockquote>
            <cite className="text-sm font-normal opacity-90 not-italic">
              — Founder
            </cite>
          </div>
        </div>
      </div>
    </section>
  );
}
