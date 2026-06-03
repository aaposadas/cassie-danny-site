"use client";
import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Carousel({ slides }: { slides: string[] }) {
  const [activeIdx, setActiveIdx] = useState(1); // Start with the middle one

  const scrollTo = (idx: number) => {
    setActiveIdx(idx);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full py-10 overflow-hidden">
      <div className="relative flex items-center justify-center w-full h-100">
        <AnimatePresence mode="popLayout">
          {slides.map((src, index) => {
            // Logic to determine position
            const offset = index - activeIdx;
            const isActive = index === activeIdx;

            return (
              <motion.div
                key={src}
                initial={false}
                animate={{
                  x: offset * 300, // Distance between images
                  scale: isActive ? 1 : 0.85,
                  opacity: isActive ? 1 : 0.4,
                  zIndex: isActive ? 10 : 5,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                onClick={() => scrollTo(index)}
                className="absolute cursor-pointer rounded-2xl bg-white" // Matches your page bg
              >
                <Image
                  src={src}
                  alt="Missionary Slide"
                  width={500}
                  height={350}
                  className="h-87.5 w-75 rounded-2xl object-cover shadow-2xl md:w-125"
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
