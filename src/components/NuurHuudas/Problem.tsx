"use client";

import { useThemeContext } from "@/context/ThemeLanguege";
import { motion } from "framer-motion";
import { Hourglass, Target, Repeat, Compass, Flame } from "lucide-react";

export default function Problem() {
  const { theme, languege } = useThemeContext();

  // 💡 Neumorphism for light mode
  const neuStyleLight = {
    background: "#E5E5E5",
    boxShadow: `
      inset -20px -20px 40px rgba(255,255,255,0.7),
      inset 20px 20px 40px rgba(13,39,80,0.16),
      -20px -20px 40px rgba(255,255,255,0.7),
      20px 20px 40px rgba(0,0,0,0.25)
    `,
  };

  return (
    <div
      className={`w-full min-h-screen flex flex-col justify-center items-center px-4 ${
        theme ? "bg-black" : "bg-white"
      }`}
    >
      <div className="max-w-4xl w-full">
        <motion.h2
          className={`text-4xl font-bold text-center ${
            theme ? "text-white" : "text-black"
          }`}
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          {languege
            ? "Та үнэхээр өөрийгөө мэдэж байна уу?"
            : "Do you really know yourself?"}
        </motion.h2>

        <motion.p
          className={`text-lg text-center mt-4 ${
            theme ? "text-gray-300" : "text-gray-700"
          }`}
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.4 }}
        >
          {languege
            ? "Тэгээд та өөрийгөө мэддэггүй учраас эдгээр асуудлууд тулгарч болно"
            : "Because you don’t know yourself, you might face problems"}
        </motion.p>
      </div>

      {/* 🧩 5 Grids */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12 max-w-6xl w-full">
        {/* 1 */}
        <motion.div
          className={`p-6 rounded-2xl row-span-2 justify-center items-center ${
            theme
              ? "bg-[#61646b]/25 text-white shadow-lg shadow-fuchsia-500/50"
              : "text-black"
          }`}
          style={!theme ? neuStyleLight : undefined}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="w-10">
            <Hourglass className="w-10 h-10 mb-4" />
            <div className="w-90% h-3.5 bg-fuchsia-600 blur-xl"></div>
          </div>
          <h3 className="text-2xl font-semibold mb-2">
            {languege ? "Цаг хугацаа алдах" : "Time wasted"}
          </h3>
          <p className={`p-2 rounded-2xl ${theme ? "text-[#7e8087]" : ""}`}>
            {languege
              ? "Олон хүн хэдэн жилийг ажил сольж өнгөрөөдөг ч, ихэнхдээ өөрийн байгалийн зан төлөв, давуу тал, ажиллах хэв маягт тохирохгүй албан тушаалд ажилладаг..."
              : "Many people spend several years moving from one job to another, often in positions that don’t match their natural personality..."}
          </p>
        </motion.div>

        {/* 2 */}
        <motion.div
          className={`p-6 rounded-2xl ${
            theme
              ? "bg-[#61646b]/25 text-white shadow-lg shadow-green-600/50"
              : "text-black"
          }`}
          style={!theme ? neuStyleLight : undefined}
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="w-10">
            <Target className="w-10 h-10 mb-4" />
            <div className="w-90% h-3.5 bg-green-600 blur-xl"></div>
          </div>
          <h3 className="text-2xl font-semibold mb-2 ">
            {languege ? "Боломжуудыг алдах" : "Missed opportunities"}
          </h3>
          <p className={`p-2 rounded-2xl ${theme ? "text-[#7e8087]" : ""}`}>
            {languege
              ? "Өөрийн давуу талыг ойлгоогүйгээс та үнэхээр амжилт гаргах боломжтой ажлуудыг алдаж мэднэ."
              : "Without understanding your strengths, you may miss roles where you could truly excel."}
          </p>
        </motion.div>

        {/* 3 */}
        <motion.div
          className={`p-6 rounded-2xl ${
            theme
              ? "bg-[#61646b]/25 text-white shadow-lg shadow-blue-600/50"
              : "text-black"
          }`}
          style={!theme ? neuStyleLight : undefined}
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="w-10">
            <Repeat className="w-10 h-10 mb-4" />
            <div className="w-90% h-3.5 bg-blue-600 blur-xl"></div>
          </div>
          <h3 className="text-2xl font-semibold mb-2">
            {languege ? "Давтагдсан алдаанууд" : "Repeated failures"}
          </h3>
          <p className={`p-2 rounded-2xl ${theme ? "text-[#7e8087]" : ""}`}>
            {languege
              ? "Ажлын хэв маягаа ойлгоогүй үед хүмүүс шинэ ажлуудад ижил алдааг давтаж мэднэ."
              : "People often repeat the same mistakes in new roles when they don’t understand their work patterns."}
          </p>
        </motion.div>

        {/* 4 */}
        <motion.div
          className={`p-6 rounded-2xl ${
            theme
              ? "bg-[#61646b]/25 text-white shadow-lg shadow-pink-600/50"
              : "text-black"
          }`}
          style={!theme ? neuStyleLight : undefined}
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="w-10">
            <Compass className="w-10 h-10 mb-4" />
            <div className="w-90% h-3.5 bg-pink-500 blur-xl"></div>
          </div>
          <h3 className="text-2xl font-semibold mb-2">
            {languege
              ? "Карьерын чиг баримжаа алдагдах"
              : "Unclear career direction"}
          </h3>
          <p className={`p-2 rounded-2xl ${theme ? "text-[#7e8087]" : ""}`}>
            {languege
              ? "Өөрийн зан төлөвөө мэдэхгүй бол карьерийн шийдвэрүүд будлиантай байдаг."
              : "Not knowing your personal traits makes career decisions confusing."}
          </p>
        </motion.div>

        {/* 5 */}
        <motion.div
          className={`p-6 rounded-2xl ${
            theme
              ? "bg-[#61646b]/25 text-white shadow-lg shadow-orange-500/50"
              : "text-black"
          }`}
          style={!theme ? neuStyleLight : undefined}
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="w-10">
            <Flame className="w-10 h-10 mb-4" />
            <div className="w-90% h-3.5 bg-orange-500 blur-xl"></div>
          </div>
          <h3 className="text-2xl font-semibold mb-2">
            {languege ? "Стресс ба burnout" : "Stress & burnout"}
          </h3>
          <p className={`p-2 rounded-2xl ${theme ? "text-[#7e8087]" : ""}`}>
            {languege
              ? "Өөрийн байдалд нийцээгүй ажил хийх нь ихэвчлэн стресс, burnout үүсгэдэг."
              : "Working in roles that clash with your natural tendencies often leads to stress and burnout."}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
