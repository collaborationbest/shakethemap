"use client";

import Footer from "../../Footer";
import {
  CandidateChatSection,
  CandidateFAQSection,
  CandidateHeroSection,
  CandidateHowItWorksSection,
  CandidateMapSection,
  CandidateSectorSection,
} from "../candidate-landing";

export default function LandingPageCandidate() {
  return (
    <div className="min-h-screen">
      <CandidateHeroSection />
      <div className="relative bg-[#58B8BA]">
        <div className="mx-auto max-w-7xl">
          <CandidateMapSection />
        </div>
      </div>
      <div className="bg-[#29706A]">
        <div className="mx-auto max-w-7xl">
          <CandidateSectorSection />
        </div>
      </div>
      <div className="relative bg-[#F8E8C6]">
        <div className="mx-auto max-w-7xl">
          <CandidateChatSection />
        </div>
      </div>
      <CandidateHowItWorksSection />
      <CandidateFAQSection />
      <Footer />
    </div>
  );
}
