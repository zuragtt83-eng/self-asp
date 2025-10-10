"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useThemeContext } from "@/context/ThemeLanguege";

import brain from "../../../public/Images/SolutionImages/brain.png";
import growth from "../../../public/Images/SolutionImages/growth.png";
import compass from "../../../public/Images/SolutionImages/compass.png";
import star from "../../../public/Images/SolutionImages/star.png";
import starInverted from "../../../public/Images/SolutionImages/starInverted.png";
import brainInverted from "../../../public/Images/SolutionImages/brainInverted.png";
import compassInverted from "../../../public/Images/SolutionImages/compassInverted.png";
import growthInverted from "../../../public/Images/SolutionImages/growthInverted.png";

import Image from "next/image";

export default function Solution() {
  const ref = useRef(null);
  const { theme, languege } = useThemeContext();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const leftX = useTransform(scrollYProgress, [0, 0.3], ["-55%", "-150%"]);
  const rightX = useTransform(scrollYProgress, [0, 0.3], ["55%", "150%"]);
  const centerY = useTransform(scrollYProgress, [0, 1], ["100%", "-40%"]);

  const StarRating = ({ filled = 1 }) => (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4].map((index) => (
        <svg
          key={index}
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2L14.5 9.5L22 9.5L16 14.5L18.5 22L12 17L5.5 22L8 14.5L2 9.5L9.5 9.5L12 2Z"
            stroke={
              index <= filled ? (theme ? "#FFFFFF" : "#000000") : "#D1D5DB"
            }
            strokeWidth="1.5"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      ))}
    </div>
  );

  return (
    <div
      className={`w-full min-h-[200vh] flex justify-center items-center flex-col ${
        theme ? "bg-black text-white" : "bg-[#f5f5f5] text-black"
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div ref={ref} className="relative h-[200vh]">
          <div className="sticky top-0 h-screen flex items-center justify-center">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <motion.div
                style={{ x: leftX }}
                className="text-center font-bold whitespace-nowrap"
              >
                <motion.div
                  initial={{ x: -110, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                >
                  {languege ? (
                    <span className="block text-2xl sm:text-4xl md:text-5xl lg:text-6xl">
                      Өөрийгөө
                    </span>
                  ) : (
                    <span className="block text-2xl sm:text-4xl md:text-5xl lg:text-6xl italic font-serif font-normal">
                      The smarter
                    </span>
                  )}
                </motion.div>
                <motion.div>
                  {languege ? (
                    <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-snug italic font-serif font-normal">
                      ухаалгаар
                    </span>
                  ) : (
                    <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-snug">
                      yourself
                    </span>
                  )}
                </motion.div>
              </motion.div>

              <motion.div
                style={{ x: rightX }}
                className="text-center font-bold whitespace-nowrap"
              >
                {languege ? (
                  <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-snug italic font-serif font-normal">
                    ойлгох
                  </span>
                ) : (
                  <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-snug">
                    way to
                  </span>
                )}
                {languege ? (
                  <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-snug">
                    арга
                  </span>
                ) : (
                  <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-snug italic font-serif font-normal">
                    understand
                  </span>
                )}
              </motion.div>
            </div>

            <motion.div
              style={{ y: centerY }}
              className="flex flex-col items-center gap-16 sm:gap-24 md:gap-32 lg:gap-36 text-6xl font-extrabold z-10"
            >
              <div
                className={`w-[280px] sm:w-[360px] md:w-[480px] lg:w-[440px] aspect-square flex items-center justify-center rounded-3xl shadow-lg ${
                  theme ? "bg-black shadow-xl shadow-fuchsia-500" : "bg-white"
                }`}
              >
                <div
                  className={`w-[95%] h-[95%] flex flex-col items-center justify-center ring-1 rounded-2xl p-4 ${
                    theme ? "ring-gray-700" : "ring-gray-300"
                  }`}
                >
                  {languege ? (
                    <div className="flex flex-col items-center justify-center">
                      <div className="flex flex-row items-center justify-center gap-2 mb-2">
                        <p
                          className={`${
                            theme ? "text-white" : "text-black"
                          } text-2xl sm:text-3xl font-bold text-center`}
                        >
                          Хувийн шинжилгээ
                        </p>
                        <StarRating filled={1} />
                      </div>
                      {theme ? (
                        <Image src={brainInverted} alt="brain"></Image>
                      ) : (
                        <Image src={brain} alt="brain"></Image>
                      )}
                      <p
                        className={`${
                          theme ? "text-gray-400" : "text-gray-600"
                        } text-sm text-center`}
                      >
                        Манай AI таны хариулт, бичвэрийн хэв маягийг шинжилж,
                        таны онцлог зан төлөв, давуу тал, нуугдмал чадварыг
                        илрүүлнэ.
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center">
                      <div className="flex flex-row items-center justify-center gap-2 mb-2">
                        <p
                          className={`${
                            theme ? "text-white" : "text-black"
                          } text-2xl sm:text-3xl font-bold text-center`}
                        >
                          Personalized Analysis
                        </p>
                        <StarRating filled={1} />
                      </div>
                      {theme ? (
                        <Image src={brainInverted} alt="brain"></Image>
                      ) : (
                        <Image src={brain} alt="brain"></Image>
                      )}
                      <p
                        className={`${
                          theme ? "text-gray-400" : "text-gray-600"
                        } text-sm text-center`}
                      >
                        Our AI studies your answers and writing style to uncover
                        your unique traits, strengths, and hidden potential.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div
                className={`w-[280px] sm:w-[360px] md:w-[480px] lg:w-[440px] aspect-square flex items-center justify-center rounded-3xl shadow-lg ${
                  theme ? "bg-black shadow-xl shadow-blue-600" : "bg-white"
                }`}
              >
                <div
                  className={`w-[95%] h-[95%] flex flex-col items-center justify-center ring-1 rounded-2xl p-4 ${
                    theme ? "bg-black ring-gray-700" : "ring-gray-300"
                  }`}
                >
                  {languege ? (
                    <div className="flex flex-col items-center justify-center">
                      <div className="flex flex-row items-center justify-center gap-2 mb-2">
                        <p
                          className={`${
                            theme ? "text-white" : "text-black"
                          } text-2xl sm:text-3xl font-bold text-center`}
                        >
                          Карьерийн тохирол
                        </p>
                        <StarRating filled={2} />
                      </div>
                      {theme ? (
                        <Image src={starInverted} alt="star"></Image>
                      ) : (
                        <Image src={star} alt="star"></Image>
                      )}
                      <p
                        className={`${
                          theme ? "text-gray-400" : "text-gray-600"
                        } text-sm text-center`}
                      >
                        Таны зан төлөвт хамгийн сайн нийцэх ажил, орчин, ажлын
                        хэв маягийг олж нээж, итгэлтэйгээр өсөж хөгжөөрэй.
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center">
                      <div className="flex flex-row items-center justify-center gap-2 mb-2">
                        <p
                          className={`${
                            theme ? "text-white" : "text-black"
                          } text-2xl sm:text-3xl font-bold text-center`}
                        >
                          Career Fit Insights
                        </p>
                        <StarRating filled={2} />
                      </div>
                      {theme ? (
                        <Image src={starInverted} alt="star"></Image>
                      ) : (
                        <Image src={star} alt="star"></Image>
                      )}
                      <p
                        className={`${
                          theme ? "text-gray-400" : "text-gray-600"
                        } text-sm text-center`}
                      >
                        Discover which roles, work styles, and environments
                        align best with your personality so you can grow with
                        confidence.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div
                className={`w-[280px] sm:w-[360px] md:w-[480px] lg:w-[440px] aspect-square flex items-center justify-center rounded-3xl shadow-lg ${
                  theme ? "bg-black shadow-xl shadow-green-600" : "bg-white"
                }`}
              >
                <div
                  className={`w-[95%] h-[95%] flex flex-col items-center justify-center ring-1 rounded-2xl p-4 ${
                    theme ? "ring-gray-700" : "ring-gray-300"
                  }`}
                >
                  {languege ? (
                    <div className="flex flex-col items-center justify-center">
                      <div className="flex flex-row items-center justify-center gap-2 mb-2">
                        <p
                          className={`${
                            theme ? "text-white" : "text-black"
                          } text-2xl sm:text-3xl font-bold text-center`}
                        >
                          Өсөлтийн зөвлөмж
                        </p>
                        <StarRating filled={3} />
                      </div>
                      {theme ? (
                        <Image src={growthInverted} alt="growth"></Image>
                      ) : (
                        <Image src={growth} alt="growth"></Image>
                      )}
                      <p
                        className={`${
                          theme ? "text-gray-400" : "text-gray-600"
                        } text-sm text-center`}
                      >
                        Анхаарал төвлөрөл, сэтгэл хөдлөлийн тэнцвэр болон хувийн
                        өсөлтийг бэхжүүлэх тодорхой, хэрэгжихүйц зөвлөгөө авна.
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center">
                      <div className="flex flex-row items-center justify-center gap-2 mb-2">
                        <p
                          className={`${
                            theme ? "text-white" : "text-black"
                          } text-2xl sm:text-3xl font-bold text-center`}
                        >
                          Growth Recommendations
                        </p>
                        <StarRating filled={3} />
                      </div>
                      {theme ? (
                        <Image src={growthInverted} alt="growth"></Image>
                      ) : (
                        <Image src={growth} alt="growth"></Image>
                      )}
                      <p
                        className={`${
                          theme ? "text-gray-400" : "text-gray-600"
                        } text-sm text-center`}
                      >
                        Receive clear and practical guidance to strengthen your
                        focus, emotional balance, and long-term personal growth.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div
                className={`w-[280px] sm:w-[360px] md:w-[480px] lg:w-[440px] aspect-square flex items-center justify-center rounded-3xl shadow-lg ${
                  theme ? "bg-black shadow-xl shadow-white" : "bg-white"
                }`}
              >
                <div
                  className={`w-[95%] h-[95%] flex flex-col items-center justify-center ring-1 rounded-2xl p-4 ${
                    theme ? "ring-gray-700" : "ring-gray-300"
                  }`}
                >
                  {languege ? (
                    <div className="flex flex-col items-center justify-center">
                      <div className="flex flex-row items-center justify-center gap-2 mb-2">
                        <p
                          className={`${
                            theme ? "text-white" : "text-black"
                          } text-2xl sm:text-3xl font-bold text-center`}
                        >
                          Өөрийгөө таних аялал
                        </p>
                        <StarRating filled={4} />
                      </div>
                      {theme ? (
                        <Image src={compassInverted} alt="compass"></Image>
                      ) : (
                        <Image src={compass} alt="compass"></Image>
                      )}
                      <p
                        className={`${
                          theme ? "text-gray-400" : "text-gray-600"
                        } text-sm text-center`}
                      >
                        Цаг хугацааны явцад өөрийгөө ойлгох чадвар хэрхэн
                        хөгжиж, таны итгэлцэл ба шийдвэр гаргалтад нөлөөлж
                        байгааг хянаарай.
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center">
                      <div className="flex flex-row items-center justify-center gap-2 mb-2">
                        <p
                          className={`${
                            theme ? "text-white" : "text-black"
                          } text-2xl sm:text-3xl font-bold text-center`}
                        >
                          Self-Awareness Journey
                        </p>
                        <StarRating filled={4} />
                      </div>
                      {theme ? (
                        <Image src={compassInverted} alt="compass"></Image>
                      ) : (
                        <Image src={compass} alt="compass"></Image>
                      )}
                      <p
                        className={`${
                          theme ? "text-gray-400" : "text-gray-600"
                        } text-sm text-center`}
                      >
                        Track how your self-understanding evolves over time and
                        see how it shapes your confidence and decision-making.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
