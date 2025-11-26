import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { changaOne } from "@/app/[locale]/font";
import { WorkCaseFilledBlackIconSVG } from "@/assets/icons";
import { Button } from "@/components/ui/button";

const CandidateMapSection = () => {
  const t = useTranslations("Homepage.MapSectionCandidate");
  const tFeat = useTranslations("Homepage.CandidateLeftSection");
  return (
    <section className="grid grid-cols-1 md:grid-cols-3">
      <div className="order-2 col-span-2 md:order-1">
        <div className="absolute left-0">
          <Image
            src="/images/map-illustration.svg"
            alt={t("image-alt")}
            width={1000}
            height={480}
            className="h-[542px] object-cover md:h-auto md:object-contain"
          />
        </div>
        <div className="z-20 flex items-center pl-6">
          <Image
            src="/images/list-offers-illustration.svg"
            alt={t("image-alt")}
            width={300}
            height={540}
            className="relative h-full max-h-[540px] w-full object-contain py-10 pb-0 md:w-auto md:py-10"
          />
        </div>
      </div>
      <div className="z-20 order-1 col-span-1 flex items-center bg-[#58B8BA] py-10 pl-6 md:order-2">
        <div className="mb-6 flex flex-col items-start justify-center space-y-6">
          <h2 className={`${changaOne.className} font-[400] text-[40px] leading-none`}>
            {t("title-desktop")}
          </h2>
          <p
            className="mt-4 max-w-[20rem] font-[400] text-[#24323A] text-sm sm:text-[16px] md:max-w-xl"
            style={{ lineHeight: "140%" }}
          >
            {t("description-desktop")}
          </p>
          <Button
            asChild
            variant="ctaWhite"
            className="w-fit justify-start rounded-lg border-none px-4 font-medium text-[14px] md:h-14 md:px-6 md:text-base"
          >
            <Link href="/map">
              <span>{tFeat("cta-candidate")}</span>
              <WorkCaseFilledBlackIconSVG className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CandidateMapSection;
