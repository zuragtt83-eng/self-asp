"use client";
import React, { useState } from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import Header from "@/components/layout/Header";
import { useThemeContext } from "@/context/ThemeLanguege";

export default function ContactFooter() {
  const { theme, languege } = useThemeContext();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const content = {
    mn: {
      badge: "Дэмжлэгийн багтай холбогдох",
      title: "Холбогдох",
      subtitle: "Бид танд хэрхэн туслах вэ",
      description:
        "Лиценз, төлбөр эсвэл техникийн асуудалтай тулгарсан уу? Санал хүсэлт өгөх үү? Үнийн төлөвлөгөөний талаар мэдээлэл авах уу? Бидэнтэй холбогдоорой.",
      form: {
        name: "Таны нэр",
        email: "Таны и-мэйл",
        message: "Мессеж",
        submit: "Илгээх",
      },
    },
    en: {
      badge: "Contact support team",
      title: "Get in touch",
      subtitle: "How can we help",
      description:
        "Experiencing licensing, billing, or technical challenges? Interested in providing feedback? Seeking information about our pricing plan? Feel free to reach out to us.",
      form: {
        name: "Your name",
        email: "Your email",
        message: "Message",
        submit: "Send message",
      },
    },
  };

  const t = languege ? content.mn : content.en;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        theme ? "bg-gray-900" : "bg-white"
      }`}
    >
      <Header />

      <div className="max-w-7xl mx-auto px-6 py-20 space-y-16">
        {/* Info Section */}
        <div>
          <span
            className={`inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4 ${
              theme
                ? "bg-purple-900/30 text-purple-300"
                : "bg-purple-100 text-purple-600"
            }`}
          >
            {t.badge}
          </span>

          <h1
            className={`text-4xl font-bold mb-1 ${
              theme ? "text-white" : "text-gray-900"
            }`}
          >
            {t.title}
          </h1>
          <h2
            className={`text-4xl font-bold mb-4 ${
              theme ? "text-white" : "text-gray-900"
            }`}
          >
            {t.subtitle}
          </h2>
          <p
            className={`text-lg mb-8 ${
              theme ? "text-gray-400" : "text-gray-600"
            }`}
          >
            {t.description}
          </p>

          {/* Minimal Contact Grid */}
          <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6">
            {/* Phone */}
            <div
              className={`flex items-center gap-3 p-4 rounded-xl border transition-colors ${
                theme
                  ? "bg-gray-800/50 border-gray-700"
                  : "bg-gray-50 border-gray-200"
              }`}
            >
              <Phone
                className={`w-6 h-6 ${
                  theme ? "text-gray-300" : "text-gray-700"
                }`}
              />
              <a
                href="tel:+97696001778"
                className={`relative inline-block font-medium ${
                  theme ? "text-white" : "text-gray-900"
                } group`}
              >
                +976 96001778
                <span
                  className={`absolute bottom-0 left-0 w-0 h-0.5 ${
                    theme ? "bg-white" : "bg-black"
                  } group-hover:w-full transition-all duration-300`}
                ></span>
              </a>
            </div>

            {/* Email */}
            <div
              className={`flex items-center gap-3 p-4 rounded-xl border transition-colors ${
                theme
                  ? "bg-gray-800/50 border-gray-700"
                  : "bg-gray-50 border-gray-200"
              }`}
            >
              <Mail
                className={`w-6 h-6 ${
                  theme ? "text-gray-300" : "text-gray-700"
                }`}
              />
              <a
                href="mailto:padatugs@gmail.com"
                className={`relative inline-block font-medium ${
                  theme ? "text-white" : "text-gray-900"
                } group`}
              >
                padatugs@gmail.com
                <span
                  className={`absolute bottom-0 left-0 w-0 h-0.5 ${
                    theme ? "bg-white" : "bg-black"
                  } group-hover:w-full transition-all duration-300`}
                ></span>
              </a>
            </div>

            {/* Address */}
            <div
              className={`flex items-center gap-3 p-4 rounded-xl border transition-colors ${
                theme
                  ? "bg-gray-800/50 border-gray-700"
                  : "bg-gray-50 border-gray-200"
              }`}
            >
              <MapPin
                className={`w-6 h-6 ${
                  theme ? "text-gray-300" : "text-gray-700"
                }`}
              />
              <span
                className={`font-medium ${
                  theme ? "text-white" : "text-gray-900"
                }`}
              >
                Sukhbaatar District, Ulaanbaatar, Mongolia
              </span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div
          className={`p-8 rounded-2xl border ${
            theme
              ? "bg-gray-800/50 border-gray-700"
              : "bg-gray-50 border-gray-200"
          }`}
        >
          <div className="space-y-6">
            <input
              type="text"
              name="name"
              placeholder={t.form.name}
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                theme
                  ? "bg-gray-900 border-gray-700 text-white placeholder-gray-500"
                  : "bg-white border-gray-300 text-gray-900 placeholder-gray-400"
              }`}
            />
            <input
              type="email"
              name="email"
              placeholder={t.form.email}
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                theme
                  ? "bg-gray-900 border-gray-700 text-white placeholder-gray-500"
                  : "bg-white border-gray-300 text-gray-900 placeholder-gray-400"
              }`}
            />
            <textarea
              name="message"
              placeholder={t.form.message}
              value={formData.message}
              onChange={handleChange}
              rows={6}
              className={`w-full px-4 py-3 rounded-lg border transition-colors resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                theme
                  ? "bg-gray-900 border-gray-700 text-white placeholder-gray-500"
                  : "bg-white border-gray-300 text-gray-900 placeholder-gray-400"
              }`}
            />
            <button
              onClick={handleSubmit}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              {t.form.submit}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
