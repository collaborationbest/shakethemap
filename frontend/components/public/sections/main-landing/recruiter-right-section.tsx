import Link from "next/link";
import { useTranslations } from "next-intl";
import { changaOne } from "@/app/[locale]/font";
import { HomeWorkRoundedIconSVG } from "@/assets/icons/home-work-rounded";
import { OctopusBlackSVG } from "@/assets/icons/octopus-black";
import { Button } from "@/components/ui/button";
import RecruiterFeatures from "../shared/recruiter-features";

const RecruiterRightSection = () => {
  const t = useTranslations("Homepage.RecruiterRightSection");
  return (
    <section className="relative w-full">
      <div className="bg-[#F6E4C5]/80 px-4 py-6 pb-20 sm:px-6 sm:py-8">
        <h3
          className={`${changaOne.className} mb-2 font-normal text-[#0A021D] text-[clamp(22px,3.2vw,32px)] leading-[110%] tracking-[1%]`}
        >
          {t("title")}
        </h3>
        <p className="mb-6 font-medium text-[#24323A]">{t("description")}</p>

        <RecruiterFeatures t={t} />

        <div className="absolute right-4 bottom-5 left-4 md:static md:mt-8">
          <Button
            asChild
            variant="ctaOrange"
            className="w-full rounded-lg font-normal text-[14px] text-black md:w-fit md:justify-start md:text-base"
          >
            <Link href="/register/pro">
              <span className="md:hidden">{t("cta-mobile")}</span>
              <span className="hidden md:block">{t("cta-desktop")}</span>
              <HomeWorkRoundedIconSVG className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      <div className="pointer-events-none absolute right-2 bottom-0 hidden lg:block">
        <OctopusBlackSVG className="h-[80px] w-[250px] opacity-90" />
      </div>
    </section>
  );
};

export default RecruiterRightSection;
