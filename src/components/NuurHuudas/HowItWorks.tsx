"use client";

import { motion } from "framer-motion";
import { useThemeContext } from "@/context/ThemeLanguege";
import { ArrowRight, Star } from "lucide-react";
import Image from "next/image";
import LogoBgBlack from "../../../public/Images/Logo/LogoBg-Black.png";
import Logo from "../../../public/Images/Logo/Logo.png";
import { useState } from "react";
import git from "../../../public/Images/Logo/git.png";
import next from "../../../public/Images/Logo/next.png";
import awards from "../../../public/Images/Logo/awards.png";
import tailwind from "../../../public/Images/Logo/tailwind.png";
import motionP from "../../../public/Images/Logo/motion.png";

export default function HowItWorks() {
  const { theme, languege } = useThemeContext();

  const neuStyleLight = {
    background: "#E5E5E5",
  };
  const FourPointedStar = ({ size = 16 }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      style={{ minWidth: size, minHeight: size }}
    >
      <path
        d="M 50 10 L 55 45 L 90 50 L 55 55 L 50 90 L 45 55 L 10 50 L 45 45 Z"
        fill="currentColor"
      />
    </svg>
  );
  const radiusPx = 110;
  const speedSec = 15;
  const [inputValue, setInputValue] = useState("");
  return (
    <div
      className={`h-auto min-h-screen p-8 transition-colors duration-500 w-[100vw] ${
        theme ? "bg-black" : "bg-white"
      }`}
    >
      <div className="text-center mb-12">
        <button
          className={`text-sm mb-4 flex items-center justify-center mx-auto gap-2 ${
            theme ? "text-gray-300" : "text-black"
          }`}
        >
          <span className="text-2xl">
            <FourPointedStar size={24} />
          </span>
          <span>
            {languege
              ? "Self-Aspect хэрхэн ажилладаг вэ?"
              : "How does Self-Aspect work?"}
          </span>
        </button>

        <motion.h1
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className={`text-5xl sm:text-6xl font-bold ${
            theme ? "text-white" : "text-black"
          }`}
        >
          {languege ? "Таны брэнд илүү сайн зүйлд" : "Your brand "}
          <span className="italic font-serif font-normal">
            {languege ? "хүрэх ёстой" : "Deserves"}
          </span>
          <br />
          {languege ? "тэгэх эрхтэй" : "better"}
        </motion.h1>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6 h-auto lg:h-[600px]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className={`col-span-12 lg:col-span-5  rounded-3xl p-8 flex flex-col ${
            theme
              ? "bg-[#61646b]/25 text-white shadow-lg shadow-amber-500/40"
              : ""
          }`}
          style={!theme ? neuStyleLight : undefined}
        >
          <h3 className="text-2xl font-semibold mb-2">
            {languege ? "Асуултанд хариулна" : "Answer a question"}
          </h3>
          <p className={`${theme ? "text-gray-300" : "text-gray-600"} mb-auto`}>
            {languege
              ? "Ямар нэгэн тестэнд баригдахгүй, өөрийнхөөрөө хариулна"
              : "Won’t be constrained by any test; will answer in their own way"}
          </p>

          <div className="mt-8 relative w-full max-w-md mx-auto">
            <div
              className={`relative overflow-hidden rounded-2xl p-6 transition-colors duration-500 ${
                theme
                  ? "bg-gradient-to-br from-gray-800 via-gray-900 to-gray-700 text-white"
                  : "bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 text-black"
              }`}
            >
              <div className="absolute top-4 left-4 w-12 h-12 bg-white rounded-2xl ">
                <Image
                  src={theme ? Logo : LogoBgBlack}
                  alt="logo"
                  className="rounded-2xl"
                />
              </div>

              <div className="text-center mt-8">
                <p className="text-xl font-semibold mb-2">
                  {languege ? "Чиний үнэт зүйл?" : "Your core value?"}
                </p>
                <div
                  className={`w-[70%] max-w-xs h-10 mx-auto flex items-center justify-center rounded-lg px-4 ${
                    theme
                      ? "bg-white/10 text-white"
                      : "bg-gray-200 text-gray-800"
                  }`}
                >
                  {inputValue ||
                    (languege ? "Таны хариулт энд..." : "Your answer here...")}
                </div>
              </div>

              <div className="mt-6 text-center">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={
                    languege ? "Энд бичнэ үү..." : "Type your answer..."
                  }
                  className={`mx-auto block w-64 rounded border-b-2 px-2 py-1 text-center transition-colors duration-300 focus:outline-none ${
                    theme
                      ? "bg-transparent border-white text-white placeholder-white focus:border-fuchsia-400"
                      : "bg-transparent border-gray-700 text-black placeholder-gray-700 focus:border-blue-500"
                  }`}
                />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className={`col-span-12 lg:col-span-4  rounded-3xl p-8 flex flex-col items-center justify-center ${
            theme
              ? "bg-[#61646b]/25 text-white shadow-lg shadow-fuchsia-500/40"
              : ""
          }`}
          style={!theme ? neuStyleLight : undefined}
        >
          <div className="flex gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${theme ? "fill-white" : "fill-black"}`}
              />
            ))}
          </div>
          <p className={`${theme ? "text-gray-300" : "text-gray-600"} mb-6`}>
            {languege
              ? "150+ дэлхий даяарх сэтгэл хангалуун үйлчлүүлэгчид"
              : "150+ Happy clients worldwide"}
          </p>
          <div className="relative w-full h-64 flex items-center justify-center">
            <div className="relative w-48 h-48">
              {/* CENTER (not rotated) */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <p className="text-xl font-bold">Self-Aspect™</p>
              </div>

              {/* ROTATING GROUP */}
              <div
                className="absolute inset-0"
                style={{ transformOrigin: "50% 50%" }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    transformOrigin: "50% 50%",
                    animation: `spin ${speedSec}s linear infinite`,
                  }}
                >
                  {[...Array(6)].map((_, i) => {
                    const angle = i * 60; // 360 / 6 = 60deg
                    return (
                      <div
                        key={i}
                        className="absolute top-1/2 left-1/2"
                        // center the wrapper, then rotate it to the angle
                        style={{
                          transform: `translate(-50%, -50%) rotate(${angle}deg)`,
                        }}
                      >
                        {/* the dot: push it outward, then counter-rotate so it's upright */}
                        <div
                          className="w-10 h-10 rounded-full bg-gray-400 border-4 border-white"
                          style={{
                            transform: `translateX(${radiusPx}px) rotate(-${angle}deg)`,
                          }}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Inline CSS for the spin (you can move this into globals.css) */}
            <style jsx>{`
              @keyframes spin {
                to {
                  transform: rotate(360deg);
                }
              }
            `}</style>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className={`col-span-12 lg:col-span-3 lg:row-span-2 rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden ${
            theme
              ? "bg-white text-black"
              : "bg-gradient-to-br from-gray-900 to-black text-white"
          }`}
        >
          <div>
            <h3 className="text-2xl font-semibold mb-6">
              {languege
                ? " Бид хэрхэн шинжилгээ хийдэг вэ?"
                : "How do we conduct analysis?"}
            </h3>
            <ul className="space-y-3">
              {[
                languege ? "Үгийн сонголт" : "Vocabulary selection",

                languege ? "Бичих хурд" : "Typing speed",
                languege
                  ? "Асуултанд хариулах үе шат"
                  : "Steps to answer a question",
                languege
                  ? "Сонголтуудаас сонгодоггүй"
                  : "Doesn’t choose from the options",
                languege ? "Хязгаарлагдмал биш" : "Unlimited",
                languege ? "Чөлөөтэй" : "Flexible ",
                languege ? "Найдвартай" : "Trustworthy",
              ].map((text, i) => (
                <li key={i} className="flex items-center gap-2">
                  <FourPointedStar size={16} /> {text}
                </li>
              ))}
            </ul>
          </div>

          <button className="bg-white text-black px-6 py-3 rounded-full flex items-center gap-2 w-fit mt-6">
            {languege ? "Эхлэх" : "Get started"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className={`col-span-12 lg:col-span-3 rounded-3xl p-8 ${
            theme
              ? "bg-[#61646b]/25 text-white shadow-lg shadow-green-500/40"
              : ""
          }`}
          style={!theme ? neuStyleLight : undefined}
        >
          <h3 className="text-2xl font-semibold mb-2">
            {languege ? "Шилдэг технологиор бүтээв" : "Built with the best"}
          </h3>
          <p className={`${theme ? "text-gray-300" : "text-gray-600"} mb-6`}>
            {languege
              ? "Хамгийн сүүлийн үеийн хэрэгслүүдийг бүрэн нэгтгэн ашиглacан."
              : "Access the latest tools, fully integrated and ready to go."}
          </p>

          <div className="flex flex-wrap justify-center items-center gap-6">
            <Image src={git} alt="Git" className="h-10 w-auto rounded-2xl" />
            <Image
              src={next}
              alt="Next.js"
              className="h-10 w-auto rounded-2xl"
            />
            <Image
              src={tailwind}
              alt="Tailwind CSS"
              className="h-10 w-auto rounded-2xl"
            />
            <Image
              src={motionP}
              alt="Framer Motion"
              className="h-10 w-auto rounded-2xl"
            />
            <Image
              src={awards}
              alt="Awards"
              className="h-10 w-auto rounded-2xl"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className={`col-span-12 lg:col-span-3 bg-gradient-to-br rounded-3xl p-8 flex flex-col justify-end relative overflow-hidden ${
            theme
              ? "from-gray-900 to-gray-800 shadow-lg shadow-orange-500/40"
              : "from-black to-red-700"
          }`}
        >
          <h3 className="text-3xl font-semibold text-white relative z-10">
            {languege ? "Найдвартай &" : "Reliable &"}
            <br />
            <span className="italic font-serif font-normal">
              {languege ? "ирээдүйд бэлэн" : "Future-ready"}
            </span>
          </h3>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className={`col-span-12 lg:col-span-3 rounded-3xl p-8 flex flex-col justify-between ${
            theme
              ? "bg-[#61646b]/25 text-white shadow-lg shadow-pink-500/40"
              : "bg-gradient-to-br from-rose-100 to-orange-100"
          }`}
          style={!theme ? neuStyleLight : undefined}
        >
          <div>
            <h3 className="text-2xl font-semibold mb-2">24/7</h3>
            <p className={`${theme ? "text-gray-300" : "text-gray-600"}`}>
              {languege ? "Үргэлж бэлэн дэмжлэг" : "Always-On support"}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-300"></div>
            <div className="bg-black text-white px-4 py-2 rounded-full text-sm">
              Hey there!
            </div>
          </div>

          <div className="flex items-center gap-3 justify-end">
            <div className="bg-white px-4 py-2 rounded-full text-sm flex items-center gap-2">
              {languege ? "Би яаж туслах вэ?" : "How can I help you?"}
              <div className="w-6 h-6 bg-black rounded-full"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
