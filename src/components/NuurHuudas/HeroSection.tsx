"use client";

import Header from "../layout/Header";
import { useThemeContext } from "@/context/ThemeLanguege";
import { motion } from "framer-motion";

export default function HeroSection() {
  const { theme, languege } = useThemeContext();

  return (
    <div
      className={`flex text-black justify-center items-center w-full flex-col h-screen ${
        theme ? "bg-black" : "bg-white"
      }`}
    >
      <Header />
      <div>
        {languege ? (
          <motion.h1
            className={`text-6xl font-bold mb-4  ${
              theme ? "text-white" : "text-black"
            }`}
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
          >
            Self-Aspect-ийн тусламжтай <br /> өөрийгөө нээцгээе
          </motion.h1>
        ) : (
          <h1
            className={`text-6xl font-bold mb-4 ${
              theme ? "text-white" : "text-black"
            }`}
          >
            Discover Yourself <br />
            with <span className="text-fuchsia-600">Self-Aspect</span>
          </h1>
        )}
        {languege ? (
          <motion.p
            className={`text-2xl ${theme ? "text-gray-300" : "text-gray-700"}`}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.3 }}
          >
            <span className="text-fuchsia-600 italic font-serif font-normal">
              {" "}
              Хэдхэн өгүүлбэрээр өөрийн зан төлөвийг шинжлэж, давуу тал,
              карьерийн санал, хуваалцах тайлан авна
            </span>
          </motion.p>
        ) : (
          <p
            className={`text-2xl ${
              theme
                ? "text-gray-300"
                : "text-gray-700 italic font-serif font-normal"
            }`}
          >
            Analyze your personality from a few sentences. Get clear strengths,
            career suggestions, and shareable reports
          </p>
        )}
        {languege ? (
          <div className="mt-6">
            <button className="bg-fuchsia-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-fuchsia-700 transition">
              Одоо эхлэх
            </button>
          </div>
        ) : (
          <div className="mt-6">
            <button className="bg-fuchsia-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-fuchsia-700 transition">
              Get Started Now
            </button>
          </div>
        )}
        {languege ? (
          <p
            className={`mt-4 text-sm ${
              theme ? "text-gray-400" : "text-gray-600"
            }`}
          >
            Бидний тухай дэлгэрэнгүй мэдээллийг{" "}
            <span className="text-fuchsia-600">Бидний тухай</span> хэсгээс авна
            уу
          </p>
        ) : (
          <p
            className={`mt-4 text-sm ${
              theme ? "text-gray-400" : "text-gray-600"
            }`}
          >
            For more information about us, please visit the{" "}
            <span className="text-fuchsia-600">About</span> section.
          </p>
        )}
      </div>
    </div>
  );
}
