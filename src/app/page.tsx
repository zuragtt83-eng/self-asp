import HowItWorks from "@/components/NuurHuudas/HowItWorks";
import HeroSection from "@/components/NuurHuudas/HeroSection";
import Problem from "@/components/NuurHuudas/Problem";
import Solution from "@/components/NuurHuudas/Solution";
import ForTeam from "@/components/NuurHuudas/ForTeam";

export default function Home() {
  return (
    <div className="flex flex-col text-black justify-center items-center w-full">
      {/* Hero секц */}
      <div className="w-full">
        <HeroSection />
      </div>

      {/* Problem секц */}
      <div className="w-full">
        <Problem />
      </div>

      {/* Solution секц */}
      <div className="w-full">
        <Solution />
      </div>

      {/* HowItWorks секц */}
      <div className="w-full min-h-screen">
        <HowItWorks />
      </div>

      {/* ForTeam секц */}
      <div className="w-full min-h-screen">
        <ForTeam />
      </div>
    </div>
  );
}
