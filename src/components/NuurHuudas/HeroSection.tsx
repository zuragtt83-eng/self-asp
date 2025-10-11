"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, TrendingUp, FileText } from "lucide-react";
import { useState } from "react";
import Header from "../layout/Header";
import { useThemeContext } from "@/context/ThemeLanguege";
export default function HeroSection() {
  const { theme, languege } = useThemeContext();

  const features = [
    { icon: Sparkles, text: languege ? "Хурдан шинжилгээ" : "Quick Analysis" },
    {
      icon: TrendingUp,
      text: languege ? "Карьерийн зөвлөгөө" : "Career Insights",
    },
    {
      icon: FileText,
      text: languege ? "Хуваалцах тайлан" : "Shareable Report",
    },
  ];

  return (
    <div
      className={`min-h-screen w-full flex flex-col transition-colors duration-300 ${
        theme ? "bg-black" : "bg-gradient-to-b from-gray-50 to-white"
      }`}
    >
      <Header />

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-8 lg:px-16">
        <div className="max-w-5xl w-full grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex"
            ></motion.div>

            {/* Heading */}
            <div className="space-y-4">
              {languege ? (
                <motion.h1
                  className={`text-5xl lg:text-6xl font-bold leading-tight ${
                    theme ? "text-white" : "text-gray-900"
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  Self-Aspect-ийн тусламжтай{" "}
                  <span className="text-fuchsia-600">өөрийгөө</span> нээцгээе
                </motion.h1>
              ) : (
                <motion.h1
                  className={`text-5xl lg:text-6xl font-bold leading-tight ${
                    theme ? "text-white" : "text-gray-900"
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  Discover <span className="text-fuchsia-600">Yourself</span>{" "}
                  with Self-Aspect
                </motion.h1>
              )}

              {languege ? (
                <motion.p
                  className={`text-lg lg:text-xl leading-relaxed ${
                    theme ? "text-gray-400" : "text-gray-600"
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  Хэдхэн өгүүлбэрээр өөрийн зан төлөвийг шинжлэж, давуу тал,
                  карьерийн санал, хуваалцах тайлан авна
                </motion.p>
              ) : (
                <motion.p
                  className={`text-lg lg:text-xl leading-relaxed ${
                    theme ? "text-gray-400" : "text-gray-600"
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  Analyze your personality from a few sentences. Get clear
                  strengths, career suggestions, and shareable reports.
                </motion.p>
              )}
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button className="group bg-fuchsia-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-fuchsia-700 transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-fuchsia-600/25">
                {languege ? "Одоо эхлэх" : "Get Started Now"}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                className={`px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 border-2 ${
                  theme
                    ? "border-gray-700 text-gray-300 hover:bg-gray-800"
                    : "border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {languege ? "Дэлгэрэнгүй" : "Learn More"}
              </button>
            </motion.div>

            {/* Footer Note */}
            <motion.p
              className={`text-sm ${theme ? "text-gray-500" : "text-gray-500"}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {languege ? (
                <>
                  Бидний тухай дэлгэрэнгүй мэдээллийг{" "}
                  <a
                    href="#about"
                    className="text-fuchsia-600 hover:text-fuchsia-700 font-medium underline decoration-1 underline-offset-2"
                  >
                    Бидний тухай
                  </a>{" "}
                  хэсгээс авна уу
                </>
              ) : (
                <>
                  For more information, visit the{" "}
                  <a
                    href="#about"
                    className="text-fuchsia-600 hover:text-fuchsia-700 font-medium underline decoration-1 underline-offset-2"
                  >
                    About
                  </a>{" "}
                  section
                </>
              )}
            </motion.p>
          </motion.div>

          {/* Right Column - Feature Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className={`p-6 rounded-2xl backdrop-blur-sm transition-all duration-300 cursor-pointer ${
                  theme
                    ? "bg-gray-900/50 border border-gray-800 "
                    : "bg-white border border-gray-200"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`p-3 rounded-xl ${
                      theme ? "bg-fuchsia-950" : "bg-fuchsia-100"
                    }`}
                  >
                    <feature.icon className="w-6 h-6 text-fuchsia-600" />
                  </div>
                  <span
                    className={`text-lg font-semibold ${
                      theme ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {feature.text}
                  </span>
                </div>
              </motion.div>
            ))}

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className={`grid grid-cols-3 gap-4 p-6 rounded-2xl ${
                theme
                  ? "bg-gray-900/30 border border-gray-800"
                  : "bg-gray-50 border border-gray-200"
              }`}
            >
              {[
                { value: "K+", label: languege ? "Хэрэглэгч" : "Users" },
                { value: "%", label: languege ? "Нарийвчлал" : "Accuracy" },
                { value: "5min", label: languege ? "Хугацаа" : "Time" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div
                    className={`text-2xl font-bold ${
                      theme ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {stat.value}
                  </div>
                  <div
                    className={`text-xs ${
                      theme ? "text-gray-500" : "text-gray-600"
                    }`}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
