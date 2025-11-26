import Link from "next/link";
import { useTranslations } from "next-intl";
import { changaOne } from "@/app/[locale]/font";
import { MagicIconSVG } from "@/assets/icons";
import { HomeWorkRoundedIconSVG } from "@/assets/icons/home-work-rounded";
import { Button } from "@/components/ui/button";

const BeforeCard = ({ t }: { t: (k: string) => string }) => {
  return (
    <div className="relative w-full max-w-xs rounded-[24px] border border-[#CBE5E6] bg-transparent md:max-w-lg">
      <div className="-top-4 absolute right-6 rounded-full bg-[#CBE5E6] px-4 py-2 font-medium text-xs shadow-sm">
        {t("before_label")}
      </div>
      <div className="p-4 md:p-6">
        <div className="mb-3 font-medium text-[#0A021D] text-xs md:text-sm">{t("field_label")}</div>
        <div className="rounded-[16px] bg-white p-2 shadow-sm md:p-4">
          <p className="mb-4 h-32 text-[#24323A] text-xs md:text-sm">{t("before_placeholder")}</p>
        </div>
      </div>
    </div>
  );
};

const AfterCard = ({ t }: { t: (k: string) => string }) => {
  return (
    <div className="-bottom-36 md:-bottom-52 absolute right-5 w-full max-w-xs rounded-[24px] border border-[#58B8BA] bg-[#F5F4EF] p-[2px] md:max-w-lg">
      <div className="-top-3 md:-top-4 absolute right-5 z-10 flex items-center gap-2 rounded-full bg-gradient-to-r from-[#58B8BA] to-[#EAB245] px-4 py-1 text-white text-xs shadow-sm md:py-2">
        <MagicIconSVG className="h-4 w-4" />
        <span>{t("after_label")}</span>
      </div>
      <div className="rounded-lg p-4 shadow-md md:rounded-xl md:p-6">
        <div className="mb-3 font-medium text-[#0A021D] text-xs md:text-sm">{t("field_label")}</div>
        <div className="space-y-2 rounded-xl bg-white p-2 text-[#24323A] text-[10px] leading-tight md:p-4 md:text-sm md:leading-normal">
          <p>{t("after_intro")}</p>
          <div className="font-medium">{t("after_missions_title")}</div>
          <ul className="list-disc pl-5">
            <li>{t("after_mission_1")}</li>
            <li>{t("after_mission_2")}</li>
            <li>{t("after_mission_3")}</li>
            <li>{t("after_mission_4")}</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

const RecruiterAiImprovement = () => {
  const t = useTranslations("Homepage.RecruiterLanding.Ai");
  return (
    <div className="grid grid-cols-1 md:grid-cols-2">
      <div className="relative bg-[#FFFCF7] px-6 py-10 md:py-16">
        <div className="relative">
          <div className="relative z-10 flex w-full max-w-2xl flex-col items-start justify-center md:items-center">
            <BeforeCard t={t} />
            <AfterCard t={t} />
          </div>
        </div>
      </div>

      <div className="relative mt-36 bg-[#257BA6] px-6 py-10 md:mt-0 md:bg-transparent md:py-20">
        <div className="mx-auto max-w-xl">
          <h2
            className={`${changaOne.className} font-[400] text-[32px] md:text-[40px]`}
            style={{
              lineHeight: "110%",
              letterSpacing: "1%",
              color: "#FFFCF7",
            }}
          >
            {t("title")}
          </h2>
          <p
            className="mt-3 font-[400] text-[#DDE7EB] text-sm md:text-base"
            style={{ lineHeight: "140%" }}
          >
            {t("subtitle")}
          </p>
          <p className="mt-4 font-[600] text-[#FFFCF7] md:text-base">{t("benefit_title")}</p>
          <p className="mt-2 text-[#DDE7EB] text-sm md:text-base" style={{ lineHeight: "150%" }}>
            {t("benefit_desc")}
          </p>
          <p className="mt-4 font-[600] text-[#FFFCF7] md:text-base">{t("example_title")}</p>
          <p className="text-[#DDE7EB] text-sm md:text-base">{t("example_input")}</p>
          <p className="text-[#DDE7EB] text-sm md:text-base">{t("example_output")}</p>
          <p className="mt-4 text-[#DDE7EB] text-sm md:text-base">{t("multilingual")}</p>

          <Button
            asChild
            variant="ctaOrange"
            className="mt-6 w-fit justify-start rounded-lg px-4 font-normal text-[14px] text-black md:h-14 md:px-6 md:text-base"
          >
            <Link href="/register/pro">
              <span>{t("cta")}</span>
              <HomeWorkRoundedIconSVG className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RecruiterAiImprovement;
