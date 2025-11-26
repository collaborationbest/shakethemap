"use client";

import Footer from "../../Footer";
import {
  RecruiterAiImprovement,
  RecruiterChat,
  RecruiterFAQ,
  RecruiterHero,
  RecruiterNearCandidate,
  RecruiterSteps,
  TryForFree,
} from "../recruiter-landing";

export default function LandingPagePro() {
  return (
    <div className="min-h-screen">
      <RecruiterHero />
      <RecruiterSteps />
      <div className="from-50% from-[#F5F4EF] to-50% to-[#257BA6] md:bg-gradient-to-r">
        <div className="mx-auto">
          <RecruiterAiImprovement />
        </div>
      </div>
      <RecruiterNearCandidate />
      <RecruiterChat />
      <TryForFree />
      <RecruiterFAQ />
      <Footer />
    </div>
  );
}
