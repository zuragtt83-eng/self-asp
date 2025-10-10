"use client";
import { useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";

import { useThemeContext } from "@/context/ThemeLanguege";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { theme, languege } = useThemeContext();

  const faqs = [
    {
      question: {
        mn: "Үгийн сонголт",
        en: "Vocabulary selection",
      },
      answer: {
        mn: "Бид таны үгийн сонголтыг — өнгө аясаар нь, төвөгшилөөр нь, сэтгэл хөдлөлийн илэрхийлэл болон давтамжаар нь — шинжилж, таны сэтгэлгээ, итгэлцэл, харилцааны хэв маягийг тодорхойлдог. Нарийн, эерэг, олон төрлийн үг хэрэглэдэг хүмүүс ихэвчлэн өөрийгөө сайн таньдаг, дасан зохицох чадвартай байдаг.",
        en: "We analyze the words you choose — their tone, complexity, emotional weight, and frequency — to understand your mindset, confidence level, and communication style. People who use precise, positive, and diverse vocabulary often demonstrate self-awareness and adaptability.",
      },
    },
    {
      question: {
        mn: "Бичих хурд",
        en: "Typing speed",
      },
      answer: {
        mn: "Бичих хурд, хэмнэл нь таны бодлоо ямар итгэлтэй, байгалийн байдлаар илэрхийлдэгийг харуулдаг. Тогтвортой, жигд хурдтай бичдэг хүн өөрийн бодолд итгэлтэй, тодорхой сэтгэдэг бол, удаан завсарладаг нь хянуур, болгоомжтой сэтгэдгийг илтгэнэ.",
        en: "Typing rhythm and speed reflect how confidently and naturally you express thoughts. Consistent and steady speed suggests comfort and clear thinking, while frequent pauses may indicate careful reasoning or hesitation.",
      },
    },
    {
      question: {
        mn: "Асуултанд хариулах үе шат",
        en: "Steps to answer a question",
      },
      answer: {
        mn: "Бид таны асуултанд хариулах үйл явцыг ажигладаг — та асуудлыг хэрхэн шинжилж, дараалалтайгаар тайлбарлаж байгааг. Энэ нь таны логик сэтгэлгээ, сэтгэл хөдлөлийн ойлголтыг илтгэдэг.",
        en: "We examine how you approach questions — do you analyze, structure, and reason step by step? This helps us understand your logical thinking and emotional awareness.",
      },
    },
    {
      question: {
        mn: "Сонголтуудаас сонгодоггүй",
        en: "Doesn't choose from the options",
      },
      answer: {
        mn: "Та урьдчилан бэлдсэн сонголтоос биш, өөрийнхөөрөө чөлөөтэй хариулдаг. Үүний ачаар систем таны жинхэнэ дуу хоолой, сэтгэлгээний хэв маягийг илүү нарийн тодорхойлж чаддаг.",
        en: "You respond freely instead of picking from pre-set choices. This helps the system capture your authentic voice, not limited by multiple-choice logic — giving more accurate personality and creativity insights.",
      },
    },
    {
      question: {
        mn: "Хязгаарлагдмал биш",
        en: "Unlimited",
      },
      answer: {
        mn: "Танд үг, хугацааны хязгаар байхгүй. AI нь таны бодлын урсгалыг байгалийн хэлбэрээр — хэрхэн эхэлж, холбогдож, хөгжиж байгааг ажиглаж илүү бүрэн дүн гаргадаг.",
        en: "You can express without strict word or time limits. The AI observes natural flow — how ideas form, connect, and evolve — giving a more complete analysis.",
      },
    },
    {
      question: {
        mn: "Чөлөөтэй",
        en: "Flexible",
      },
      answer: {
        mn: "Таны бичлэгийн хэв маяг янз бүр байж болно — ноцтой, бүтээлч эсвэл энгийн. Систем нь таны өнгө аясыг дагаж, харилцааны уян хатан байдлыг илрүүлдэг нь сэтгэл санааны ухаалаг байдлын чухал шинж юм.",
        en: "Your writing style can shift — serious, creative, or casual. The system adapts to your tone and finds your communication flexibility, an important sign of emotional intelligence.",
      },
    },
    {
      question: {
        mn: "Найдвартай",
        en: "Trustworthy",
      },
      answer: {
        mn: "Бүх шинжилгээ нь нууцлалтай, ил тод логикт тулгуурладаг — хэн нэгнийг дүгнэх зорилготой биш. Таны өгсөн мэдээлэл бүрийг шударга, нэг ижил шалгуураар үнэлдэг.",
        en: "Every analysis is private and based on transparent logic — not judgment. It ensures consistent, fair evaluation of your input across all sessions.",
      },
    },
    {
      question: {
        mn: "Ухаалаг",
        en: "Smart",
      },
      answer: {
        mn: "Систем нь таны бичвэрийн хэмнэл, сэтгэл хөдлөлийн өнгө, үгийн хэв маягийг холбон судалж, итгэлцэл, өрөвч сэтгэл, тодорхой сэтгэх зэрэг сэтгэлзүйн хэмжээсийг илрүүлдэг.",
        en: "The system learns patterns across your text — linking emotional tone, pacing, and vocabulary to psychological dimensions like confidence, empathy, and clarity.",
      },
    },
  ];

  const content = {
    heading: {
      mn: "Танд асуулт байна уу?",
      en: "You still have questions?",
    },
    description: {
      mn: "Хэрэглэгч бүрийн хэрэгцээ өөр өөр байдаг. Манай мэргэжилтнүүд танд тохирсон шийдлийг олоход туслах болно — ярилцъя.",
      en: "Every team's needs are different. Let our experts show you how Platform can work for your specific requirements — let's have a chat and find the right solution for you.",
    },
    button: {
      mn: "Ярилцъя",
      en: "Let's have a chat",
    },
    badge: {
      mn: "Таны амжилт\nманай дэмжлэг",
      en: "you lead innovation\nwe turn infrastructure",
    },
  };

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const lang = languege ? "mn" : "en";

  return (
    <div
      className={`min-h-screen ${
        theme ? "bg-zinc-900 text-white" : "bg-white text-black"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-16 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`border-b ${
                  theme ? "border-zinc-800" : "border-zinc-200"
                } transition-all duration-300`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full py-6 flex items-center justify-between text-left group hover:text-fuchsia-500 transition-colors"
                >
                  <span className="text-lg font-light pr-4">
                    {faq.question[lang]}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-0.5 bg-fuchsia-500"></div>
                    <ChevronDown
                      className={`w-5 h-5 text-fuchsia-500 transition-transform duration-300 flex-shrink-0 ${
                        openIndex === index ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? "max-h-96 pb-6" : "max-h-0"
                  }`}
                >
                  <p
                    className={`${
                      theme ? "text-zinc-400" : "text-zinc-600"
                    } leading-relaxed pr-12`}
                  >
                    {faq.answer[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:sticky lg:top-24">
            <div className="relative mb-8">
              <div className="w-full h-80 bg-gradient-to-br from-fuchsia-500/20 to-purple-500/20 rounded-lg flex items-center justify-center">
                <div className="text-6xl font-bold text-fuchsia-500/50">
                  LOGO
                </div>
              </div>
              <div className="absolute bottom-4 right-4 bg-fuchsia-500 rounded-full w-32 h-32 flex items-center justify-center shadow-lg">
                <div className="text-center px-4">
                  <div className="text-xs font-light leading-tight text-white whitespace-pre-line">
                    {content.badge[lang]}
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`${
                theme ? "bg-zinc-800/50" : "bg-zinc-100/80"
              } rounded-lg p-8 backdrop-blur`}
            >
              <h2 className="text-4xl font-light mb-4">
                {content.heading[lang]}
              </h2>
              <p
                className={`${
                  theme ? "text-zinc-400" : "text-zinc-600"
                } mb-8 leading-relaxed`}
              >
                {content.description[lang]}
              </p>
              <button className="bg-fuchsia-500 hover:bg-fuchsia-600 text-white px-8 py-4 rounded-lg flex items-center gap-3 transition-all transform hover:translate-x-1 group">
                <span className="font-medium">{content.button[lang]}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
