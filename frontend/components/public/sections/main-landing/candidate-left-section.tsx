import Link from "next/link";
import { useTranslations } from "next-intl";
import { changaOne } from "@/app/[locale]/font";
import { WorkCaseFilledIconSVG } from "@/assets/icons/work-case-filled";
import { Button } from "@/components/ui/button";
import { CandidateFeatures } from "../shared";

const CandidateLeftSection = () => {
  const t = useTranslations("Homepage.CandidateLeftSection");
  return (
    <section className="w-full">
      <div className="relative bg-[#CDE6E3]/70 px-4 py-6 pb-20 sm:px-6 sm:py-8">
        <h3
          className={`${changaOne.className} mb-2 font-normal text-[#0A021D] text-[clamp(22px,3.2vw,32px)] leading-[110%] tracking-[1%]`}
        >
          {t("title")}
        </h3>
        <p className="mb-6 font-medium text-[#24323A]">{t("description")}</p>

        <CandidateFeatures t={t} />

        <div className="absolute right-4 bottom-5 left-4 md:static md:mt-8">
          <Button
            asChild
            variant="ctaBlue"
            className="w-full rounded-lg border-none font-normal text-[14px] md:w-fit md:justify-start md:text-base"
          >
            <Link href="/map">
              <span className="md:hidden">{t("cta-mobile")}</span>
              <span className="hidden md:block">{t("cta-desktop")}</span>
              <WorkCaseFilledIconSVG className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CandidateLeftSection;
