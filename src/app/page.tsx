import HowItWorks from "@/components/NuurHuudas/HowItWorks";
import HeroSection from "@/components/NuurHuudas/HeroSection";
import Problem from "@/components/NuurHuudas/Problem";
import Solution from "@/components/NuurHuudas/Solution";
import HowItsGoing from "@/components/NuurHuudas/HowItsGoing";
import AnalyzePage from "@/components/NuurHuudas/test";

export default function Home() {
  return (
    <div className="flex flex-col text-black  justify-center items-center h-auto w-full">
      <HeroSection />
      <Problem />
      <Solution />
      <div className="relative">
        <div className=" min-h-screen w-full ">
          <HowItWorks />
        </div>
        <HowItsGoing />
      </div>
      <AnalyzePage />
    </div>
  );
}
