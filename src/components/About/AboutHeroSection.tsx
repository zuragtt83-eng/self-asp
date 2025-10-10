"use client";
import { motion } from "framer-motion";
import { Brain, Sparkles, Shield, Eye, Zap, Network } from "lucide-react";
import { useThemeContext } from "@/context/ThemeLanguege";
import Header from "../layout/Header";

export default function AboutAnalyzePage() {
  const { theme, languege } = useThemeContext();

  const content = {
    heading: {
      mn: "Бид яагаад анализ хийдэг вэ?",
      en: "Why We Analyze",
    },
    subheading: {
      mn: "Хүн бүрийн бодол өөр. Харин бид тэр онцлогийг ойлгохын тулд анализ хийдэг.",
      en: "Every mind is unique. We analyze to understand that individuality.",
    },
    sections: {
      mn: [
        {
          title: "Бодлын урсгалыг ажиглах",
          text: "Таны бичлэгийн хурд, үгийн сонголт, бүтэц бүр таны сэтгэлгээний хэв маягийг илтгэнэ. AI эдгээрийг ажиглан дүн шинжилж, таны логик, мэдрэмж, уялдааг тодорхойлдог.",
          icon: Eye,
        },
        {
          title: "Жинхэнэ сэтгэлгээ, хуурамч биш",
          text: "Бид сонголтоос хамаарах биш, чөлөөтэй бичлэгээс шинжилгээ хийдэг. Энэ нь таны бодит дуу хоолойг илүү нарийн тодорхойлдог.",
          icon: Sparkles,
        },
        {
          title: "Шударга ба найдвартай",
          text: "Системийн зорилго бол шүүх биш, ойлгох. Таны өгөгдөл бүрийг ижил шалгуураар, ил тод логикоор дүгнэдэг.",
          icon: Shield,
        },
      ],
      en: [
        {
          title: "Observing Thought Flow",
          text: "Your speed, word choice, and structure reveal your mental rhythm. AI interprets these to understand your logic, emotion, and consistency.",
          icon: Eye,
        },
        {
          title: "Authentic, Not Forced",
          text: "We analyze free expression — not choices from a list. That lets us understand your true voice, unfiltered by restrictions.",
          icon: Sparkles,
        },
        {
          title: "Fair and Transparent",
          text: "Our goal isn't judgment — it's understanding. Every input is analyzed with the same transparent logic and fairness.",
          icon: Shield,
        },
      ],
    },
    closing: {
      mn: "Хүн бүрийн бодлын хэв маяг дахин давтагдашгүй. Түүнийг ойлгох нь хамтын хөгжлийн эхлэл юм.",
      en: "Every thinking pattern is unique — understanding it is the start of meaningful collaboration.",
    },
  };

  const lang = languege ? "en" : "mn";

  return (
    <div
      className={`min-h-screen ${
        theme ? "bg-zinc-950 text-white" : "bg-white text-black"
      }`}
    >
      <Header />

      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row items-center justify-between px-6 sm:px-8 lg:px-20 py-20 gap-10">
        {/* Text */}
        <motion.div
          className="max-w-xl w-full"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light mb-6">
            {content.heading[lang]}
          </h1>
          <p
            className={`text-base sm:text-lg ${
              theme ? "text-zinc-400" : "text-zinc-600"
            } leading-relaxed`}
          >
            {content.subheading[lang]}
          </p>
        </motion.div>

        {/* Visual Illustration */}
        <motion.div
          className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Brain
            className={`w-24 h-24 ${theme ? "text-zinc-200" : "text-zinc-700"}`}
          />
        </motion.div>
      </div>

      {/* Content Sections */}
      <div className="max-w-6xl mx-auto px-6 sm:px-8 py-12 sm:py-20">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {content.sections[lang].map((sec, i) => {
            const Icon = sec.icon;
            return (
              <motion.div
                key={i}
                className={`rounded-2xl p-6 sm:p-8 ${
                  theme ? "bg-zinc-900" : "bg-zinc-50"
                } border ${
                  theme ? "border-zinc-800" : "border-zinc-200"
                } hover:border-zinc-500 transition-all duration-200`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
              >
                <div className="mb-4">
                  <Icon
                    className={`w-7 h-7 ${
                      theme ? "text-zinc-300" : "text-zinc-700"
                    }`}
                  />
                </div>
                <h3 className="text-lg sm:text-xl font-medium mb-2">
                  {sec.title}
                </h3>
                <p
                  className={`text-sm sm:text-base ${
                    theme ? "text-zinc-400" : "text-zinc-600"
                  }`}
                >
                  {sec.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Closing Statement */}
      <motion.div
        className="text-center px-6 pb-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <div className="max-w-3xl mx-auto">
          <p
            className={`text-lg sm:text-xl font-light ${
              theme ? "text-zinc-300" : "text-zinc-700"
            } leading-relaxed`}
          >
            {content.closing[lang]}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
