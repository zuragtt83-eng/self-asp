"use client";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

import { useThemeContext } from "@/context/ThemeLanguege";

export default function Footer() {
  const [email, setEmail] = useState("");
  const { theme, languege } = useThemeContext();

  const handleSubmit = () => {
    if (email) {
      console.log("Newsletter signup:", email);
      setEmail("");
    }
  };

  return (
    <div
      className={`${
        theme ? "bg-zinc-900" : "bg-gray-50"
      } flex items-center justify-center p-8`}
    >
      <footer
        className={`w-full max-w-7xl ${
          theme ? "bg-zinc-800" : "bg-neutral-100"
        } px-12 py-20 rounded-2xl`}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-24">
          <div>
            <p
              className={`text-xs ${
                theme ? "text-gray-500" : "text-gray-400"
              } tracking-wider uppercase mb-6`}
            >
              [06]
            </p>
            <h2
              className={`text-2xl font-light mb-4 ${
                theme ? "text-white" : "text-gray-900"
              }`}
            >
              {languege ? "Мэдээллийн самбар" : "Newsletter"}
            </h2>
            <p
              className={`text-sm ${
                theme ? "text-gray-400" : "text-gray-600"
              } mb-6 leading-relaxed`}
            >
              {languege
                ? "Хоёр долоо хоног тутамд төслийн онцлох мэдээ, дизайны тэмдэглэл, студийн мэдээг имэйлээр авах бол бүртгүүлээрэй. Спам байхгүй, амлаж байна."
                : "Enter your email for biweekly project highlights, design notes, and studio news. No spam, promise."}
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={languege ? "Имэйл хаяг" : "Email Address"}
                className={`flex-1 px-4 py-3 rounded-3xl ${
                  theme
                    ? "bg-zinc-700 border-zinc-600 text-white placeholder-gray-500"
                    : "bg-white border-gray-300 text-gray-900 placeholder-gray-400"
                } border text-sm focus:outline-none ${
                  theme ? "focus:border-zinc-500" : "focus:border-gray-400"
                } transition-colors`}
              />
              <button
                onClick={handleSubmit}
                className={`rounded-2xl ${
                  theme
                    ? "bg-white hover:bg-gray-200"
                    : "bg-gray-900 hover:bg-gray-800"
                } px-5 transition-colors`}
              >
                <ArrowRight
                  className={`w-5 h-5 ${theme ? "text-black" : "text-white"}`}
                />
              </button>
            </div>
          </div>

          <div>
            <h3
              className={`text-xs ${
                theme ? "text-gray-500" : "text-gray-400"
              } tracking-wider uppercase mb-6`}
            >
              {languege ? "ХОЛБООСУУД" : "NAVIGATE"}
            </h3>
            <nav>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#about"
                    className={`relative inline-block ${
                      theme ? "text-white" : "text-gray-900"
                    } group`}
                  >
                    {languege ? "Бидний тухай" : "About"}
                    <span
                      className={`absolute bottom-0 left-0 w-0 h-0.5 ${
                        theme ? "bg-white" : "bg-black"
                      } group-hover:w-full transition-all duration-300`}
                    ></span>
                  </a>
                </li>
                <li>
                  <a
                    href="#portfolio"
                    className={`relative inline-block ${
                      theme ? "text-white" : "text-gray-900"
                    } group`}
                  >
                    {languege ? "Портфолио" : "Portfolio"}
                    <span
                      className={`absolute bottom-0 left-0 w-0 h-0.5 ${
                        theme ? "bg-white" : "bg-black"
                      } group-hover:w-full transition-all duration-300`}
                    ></span>
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className={`relative inline-block ${
                      theme ? "text-white" : "text-gray-900"
                    } group`}
                  >
                    {languege ? "Үйлчилгээ" : "Services"}
                    <span
                      className={`absolute bottom-0 left-0 w-0 h-0.5 ${
                        theme ? "bg-white" : "bg-black"
                      } group-hover:w-full transition-all duration-300`}
                    ></span>
                  </a>
                </li>
                <li>
                  <a
                    href="#team"
                    className={`relative inline-block ${
                      theme ? "text-white" : "text-gray-900"
                    } group`}
                  >
                    {languege ? "Баг" : "Team"}
                    <span
                      className={`absolute bottom-0 left-0 w-0 h-0.5 ${
                        theme ? "bg-white" : "bg-black"
                      } group-hover:w-full transition-all duration-300`}
                    ></span>
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className={`relative inline-block ${
                      theme ? "text-white" : "text-gray-900"
                    } group`}
                  >
                    {languege ? "Холбоо барих" : "Contact"}
                    <span
                      className={`absolute bottom-0 left-0 w-0 h-0.5 ${
                        theme ? "bg-white" : "bg-black"
                      } group-hover:w-full transition-all duration-300`}
                    ></span>
                  </a>
                </li>
                <li>
                  <a
                    href="#news"
                    className={`relative inline-block ${
                      theme ? "text-white" : "text-gray-900"
                    } group`}
                  >
                    {languege ? "Мэдээ" : "News"}
                    <span
                      className={`absolute bottom-0 left-0 w-0 h-0.5 ${
                        theme ? "bg-white" : "bg-black"
                      } group-hover:w-full transition-all duration-300`}
                    ></span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <div>
            <div className="mb-8">
              <h3
                className={`text-xs ${
                  theme ? "text-gray-500" : "text-gray-400"
                } tracking-wider uppercase mb-4`}
              >
                {languege ? "УТАС" : "PHONE"}
              </h3>
              <p className={theme ? "text-white" : "text-gray-900"}>96001778</p>
            </div>
            <div className="mb-8">
              <h3
                className={`text-xs ${
                  theme ? "text-gray-500" : "text-gray-400"
                } tracking-wider uppercase mb-4`}
              >
                {languege ? "ИМЭЙЛ" : "EMAIL"}
              </h3>
              <a
                href="mailto:padatugs@gmail.com"
                className={`relative inline-block ${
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
            <div>
              <h3
                className={`text-xs ${
                  theme ? "text-gray-500" : "text-gray-400"
                } tracking-wider uppercase mb-4`}
              >
                {languege ? "ХАЯГ" : "ADDRESS"}
              </h3>
              <p className={theme ? "text-white" : "text-gray-900"}>
                {languege ? "Улаанбаатар хот" : "Ulaanbaatar city"}
                <br />
                {languege ? "Монгол улс" : "Mongolia"}
              </p>
            </div>
          </div>
        </div>

        <div className="mb-16 overflow-hidden">
          <h1
            className={`text-6xl font-light flex justify-end md:text-9xl ${
              theme ? "text-zinc-700" : "text-gray-300"
            } tracking-tight`}
          >
            Self-Aspect
          </h1>
        </div>

        <div className="flex justify-between items-center text-sm gap-1.5 flex-wrap">
          <p className={theme ? "text-gray-500" : "text-gray-500"}>
            {languege ? "Self-Баг © 2025" : "Self-Team © 2025"}
          </p>
          <p className={theme ? "text-gray-500" : "text-gray-500"}>
            {languege ? "Хөгжүүлсэн" : "Built by"}{" "}
            <a href="#" className="relative inline-block group">
              Pada-1-1
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
