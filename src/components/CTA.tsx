"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  const images = [
    "/assets/footer-1.jpg",
    "/assets/footer-2.jpg",
    "/assets/footer-3.jpg",
    "/assets/footer-4.jpg",
  ];

  return (
    <section className="w-full flex justify-center mt-20 px-6">
      <div
        className="bg-blue-900 flex flex-col lg:flex-row justify-between items-center rounded-[32px] shadow-lg p-8"
        style={{
          width: "1162px",
          height: "380px",
        }}
      >
        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-col justify-center text-left text-white mb-8 lg:mb-0"
        >
          <h2 className="text-[32px] md:text-[40px] font-bold mb-4 leading-snug">
            Ready to launch your next venture?
          </h2>
          <p className="text-gray-200 mb-8 text-base md:text-lg max-w-[400px]">
            Join us in shaping the next wave of disruptive startups.
          </p>

          {/* Button */}
          <button
            className="flex items-center justify-between bg-black text-white rounded-[40px] cursor-pointer transition hover:bg-gray-800"
            style={{
              width: "193px",
              height: "52px",
              padding: "6px 6px 6px 20px",
              gap: "16px",
            }}
          >
            <span className="text-sm font-medium">Get In Touch</span>
            <span className="w-[40px] h-[40px] rounded-full bg-white flex items-center justify-center">
              <ArrowRight size={20} className="text-black" />
            </span>
          </button>
        </motion.div>

        {/* Image Grid */}
        <div className="grid grid-cols-2 gap-4 lg:gap-5">
          {images.map((src, index) => (
            <div
              key={index}
              className="w-[200px] h-[150px] relative rounded-[20px] overflow-hidden"
            >
              <Image
                src={src}
                alt={`CTA${index + 1}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
