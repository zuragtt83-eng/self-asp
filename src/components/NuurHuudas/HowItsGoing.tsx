"use client";
import { useThemeContext } from "@/context/ThemeLanguege";
import { motion, useScroll, useTransform } from "framer-motion";

import { useRef } from "react";

export default function OrchingiinZurag() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const { theme, languege } = useThemeContext();
  const slideY = useTransform(scrollYProgress, [0, 1], ["100%", "0%"]);

  return (
    <div ref={containerRef} className="relative h-[200vh] w-full">
      <div
        className={`sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bottom-0 ${
          theme ? "bg-black" : "bg-white"
        }`}
      >
        <div className=" origin-center transition-all duration-500 w-[80%] h-[80%] bg-black rounded-3xl"></div>
      </div>

      <section className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          style={{ y: slideY }}
          className="relative h-screen w-full bg-amber-50 text-white text-5xl font-bold flex items-center justify-center"
        >
          Slide 2
        </motion.div>
      </section>
    </div>
  );
}
