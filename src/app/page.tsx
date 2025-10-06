import HeroSection from "@/components/NuurHuudas/HeroSection";
import Problem from "@/components/NuurHuudas/Problem";
import Solution from "@/components/NuurHuudas/Solution";


export default function Home() {
  return (
    <div className="flex flex-col text-black  justify-center items-center h-auto w-full">
      <HeroSection />
      <Problem />
      <Solution />
  
    </div>
  );
}
