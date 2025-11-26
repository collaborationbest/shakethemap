"use client";

import Footer from "@/components/public/Footer";
import { CandidateLeftSection, MainHero, RecruiterRightSection } from "../main-landing";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <MainHero />
      <div className="bg-gradient-to-r from-50% from-[#CDE6E3] to-50% to-[#F6E4C5]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-0">
          <CandidateLeftSection />
          <RecruiterRightSection />
        </div>
      </div>
      <Footer />
    </div>
  );
}
