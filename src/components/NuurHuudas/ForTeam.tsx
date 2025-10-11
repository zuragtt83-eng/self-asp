"use client";
import { useThemeContext } from "@/context/ThemeLanguege";

import { Award, Star, TrendingUp, Users, Zap } from "lucide-react";
import { useRef } from "react";

export default function ForTeam() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { theme, languege } = useThemeContext();

  return (
    <div ref={containerRef} className="w-full">
      <div
        className={`sticky top-0  w-full flex items-center justify-center overflow-hidden h-auto ${
          theme ? "bg-black" : "bg-white"
        }`}
      >
        <div className="origin-center transition-all duration-500 w-[85%] h-auto rounded-3xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col justify-center items-center text-center p-8">
            <p
              className={`text-4xl md:text-5xl font-bold ${
                theme ? "text-white" : "text-black"
              }`}
            >
              {languege
                ? "Ажил олгогч, ажил хайгчид болон багуудад хэрхэн нөлөөлөх вэ?"
                : "How will it affect employers, job seekers, and teams?"}
            </p>

            <div className="mt-8 w-full">
              <div className="max-w-6xl mx-auto space-y-6">
                <div className="relative rounded-3xl p-8 shadow-2xl bg-[url('/Images/Team/mainbg.png')] bg-cover bg-center overflow-hidden">
                  <div className="absolute inset-0 bg-black/50" />
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <div className="flex items-start justify-between mb-6">
                      <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                        <span className="text-white font-semibold text-sm">
                          TEAM PREMIUM
                        </span>
                      </div>
                      <div className="flex gap-3">
                        <Star className="w-5 h-5 text-white" />
                        <TrendingUp className="w-5 h-5 text-white" />
                      </div>
                    </div>

                    <div className="flex justify-center items-center py-8">
                      <div className="bg-white rounded-full p-8 shadow-xl">
                        <Users className="w-16 h-16 text-indigo-600" />
                      </div>
                    </div>

                    <div className="mt-8 text-center">
                      <h2 className="text-white text-3xl font-bold mb-2">
                        Collaborate with Your Team
                      </h2>
                      <p className="text-white/80 text-lg">
                        {languege
                          ? "Хүн ганцаараа бүх зүйлийг хийж чадахгүй. Хамгийн үр дүнтэй шийдэл нь багийн ойлголт, хувь хүний зөв хуваарилалтаар бий болдог."
                          : "No one can do everything alone. Optimal outcomes come from clear team understanding and proper individual allocation."}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="relative bg-[url('/Images/Team/solo.png')] bg-center bg-cover rounded-3xl p-6 shadow-lg overflow-hidden">
                    <div className="absolute inset-0 bg-black/40" />
                    <div className="relative z-10 text-white">
                      <div className="bg-white rounded-full w-14 h-14 flex items-center justify-center mb-4 shadow-lg">
                        <Award className="w-6 h-6 text-emerald-600" />
                      </div>
                      <h3 className="text-lg md:text-xl font-bold">
                        {languege ? "Баг " : "Team"}
                      </h3>

                      <p className="text-sm md:text-base opacity-90 mt-2">
                        {languege
                          ? "Баг доторх харилцаа, үүрэг хуваарилалт буруу байвал бүтээмж багасна, маргаан нэмэгдэнэ."
                          : "Misaligned communication or role allocation reduces productivity and increases conflicts."}
                      </p>
                    </div>
                  </div>

                  <div className="relative bg-[url('/Images/Team/help.png')] bg-center bg-cover rounded-3xl p-6 shadow-lg overflow-hidden">
                    <div className="absolute inset-0 bg-black/40" />
                    <div className="relative z-10 text-white">
                      <div className="bg-white rounded-full w-14 h-14 flex items-center justify-center mb-4 shadow-lg">
                        <Zap className="w-6 h-6 text-orange-600" />
                      </div>
                      <h3 className="text-lg md:text-xl font-bold">
                        {languege ? "Холбоо" : "Connection"}
                      </h3>
                      <p className="text-sm md:text-base opacity-90 mt-2">
                        {languege
                          ? "Таны гүйцэтгэх тодорхой үүрэг. Хариуцлагаа мэдэх нь багийн бүтээмжийг нэмэгдүүлдэг."
                          : "Specific tasks you are accountable for. Knowing responsibilities increases team efficiency."}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 ">
                    <div className="bg-white rounded-3xl p-6 shadow-lg h-full flex flex-col justify-center">
                      <p className="text-sm md:text-base text-gray-700">
                        {languege
                          ? "Өндөр чадвартай хувь хүн ганцаараа сайн байж болно, гэхдээ багийн уялдаа холбоо муу бол бүтээмж алдагдана.Бид үүнийг шийднэ."
                          : "A highly skilled individual can be good alone, but poor team cohesion reduces productivity.We solve it."}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
