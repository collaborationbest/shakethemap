"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { changaOne } from "@/app/[locale]/font";
import { HomeWorkRoundedIconSVG } from "@/assets/icons/home-work-rounded";
import { Button } from "@/components/ui/button";
import RecruiterFeatures from "../shared/recruiter-features";

const RecruiterHero = () => {
  const tFeatures = useTranslations("Homepage.RecruiterRightSection");
  const tHero = useTranslations("Homepage.RecruiterLanding.Hero");

  return (
    <section className="relative overflow-hidden bg-[#FFFCF7]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-8 pt-4 sm:pt-8 md:grid-cols-2 md:pt-10">
          <div className="pb-[50px]">
            <h1
              className={`${changaOne.className} font-[400] text-[40px] md:text-[56px]`}
              style={{ lineHeight: "110%", letterSpacing: "1%", color: "#0A021D" }}
            >
              {tHero("title")}
            </h1>
            <p
              className="mt-4 max-w-xl font-[400] text-[#24323A] text-sm sm:text-[16px]"
              style={{ lineHeight: "140%" }}
            >
              {tHero("description")}
            </p>

            <div className="mt-6 space-y-4">
              <Button
                asChild
                variant="ctaOrange"
                className="w-fit justify-start rounded-lg px-4 font-normal text-[14px] text-black md:h-14 md:px-6 md:text-base"
              >
                <Link href="/register/pro">
                  <span>{tHero("cta")}</span>
                  <HomeWorkRoundedIconSVG className="h-4 w-4" />
                </Link>
              </Button>
              <div className="flex items-center text-[#24323A] text-sm">
                <span>{tHero("credits")}</span>
              </div>
            </div>

            <div className="mt-6">
              <RecruiterFeatures t={tFeatures} isHero />
            </div>
          </div>

          <div className="relative mt-4 md:mt-0">
            <Image
              src="/images/recruiter-hero-map.png"
              alt="Map"
              width={670}
              height={738}
              priority
              className="relative z-0 h-[430px] w-auto rounded-2xl border-[#CBE5E6] border-t object-cover md:h-[700px] md:w-[668px] md:border-none"
            />
            <Image
              src="/images/recruiter-smiled-man.png"
              alt="Recruiter"
              width={450}
              height={520}
              priority
              className="absolute right-16 bottom-0 z-10 translate-x-1/2 rounded-xl object-contain md:right-[50%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecruiterHero;
