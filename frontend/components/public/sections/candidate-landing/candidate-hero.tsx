import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { changaOne } from "@/app/[locale]/font";
import { WorkCaseFilledIconSVG } from "@/assets/icons/work-case-filled";
import CandidateFeatures from "@/components/public/sections/shared/candidate-features";
import { Button } from "@/components/ui/button";

const CandidateHeroSection = () => {
  const tHero = useTranslations("Homepage.HeroSectionCandidate");
  const tFeat = useTranslations("Homepage.CandidateLeftSection");
  return (
    <section className="relative overflow-hidden bg-[#CFE7E6]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative z-20 grid grid-cols-1 gap-4 pb-48 md:grid-cols-2 md:gap-8 md:pb-0">
          <div className="py-8 text-left sm:py-12 lg:py-16">
            <h1
              className={`${changaOne.className} font-[400] text-[40px] md:text-[56px]`}
              style={{ lineHeight: "110%", letterSpacing: "1%", color: "#0A021D" }}
            >
              {tHero("title-main")}
            </h1>
            <p
              className="mt-4 max-w-[20rem] font-[400] text-[#24323A] text-sm sm:text-[16px] md:max-w-xl"
              style={{ lineHeight: "140%" }}
            >
              {tHero("description")}
            </p>

            <div className="mt-6">
              <CandidateFeatures t={tFeat} isHero />
            </div>

            <div className="mt-6 flex">
              <Button
                asChild
                variant="ctaBlue"
                className="w-fit justify-start rounded-lg border-none px-4 font-normal text-[14px] md:h-14 md:px-6 md:text-base"
              >
                <Link href="/map">
                  <span>{tFeat("cta-candidate")}</span>
                  <WorkCaseFilledIconSVG className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="-right-[11rem] -bottom-14 absolute flex justify-end md:static md:right-auto">
            <Image
              src="/images/candidate-smiling-man.png"
              alt="Candidate"
              width={496}
              height={382}
              priority
              className="relative z-10 h-[120%] rounded-xl object-contain object-top md:h-auto md:object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CandidateHeroSection;
