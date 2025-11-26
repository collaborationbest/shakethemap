import Link from "next/link";
import { useTranslations } from "next-intl";
import { changaOne } from "@/app/[locale]/font";
import { OctopusSectorIconSVG } from "@/assets/sector-icons";
import { Button } from "@/components/ui/button";

const CandidateSectorSection = () => {
  const t = useTranslations("Homepage.SectorsSection");
  const titles = Array.from({ length: 10 }).map((_, i) => t(`sectors_full.${i}.title`));
  const colors = [
    "#FA3F42",
    "#519EF6",
    "#0051FF",
    "#9B43ED",
    "#942761",
    "#3136B4",
    "#414141",
    "#EF773F",
    "#E99B00",
    "#279474",
  ];
  const sectors = titles.map((title, idx) => ({
    title,
    icon: <OctopusSectorIconSVG color={colors[idx % colors.length]} />,
    color: colors[idx % colors.length],
  }));
  return (
    <section className="relative">
      <div className="mx-auto max-w-7xl px-6 py-10 md:py-16">
        <div className="flex flex-col items-center gap-8 md:flex-row">
          <div className="md:flex-1">
            <h2
              className={`${changaOne.className} font-[400] text-[40px]`}
              style={{
                lineHeight: "110%",
                letterSpacing: "1%",
                color: "#FFFCF7",
              }}
            >
              {t("title-desktop")}
            </h2>
            <p
              className="mt-4 max-w-xl font-[400] text-[#E6F4F1] text-sm sm:text-[16px]"
              style={{ lineHeight: "140%" }}
            >
              {t("subtitle-desktop")}
            </p>
          </div>

          <div className="md:flex-[2]">
            <div className="hidden flex-wrap gap-2 md:flex">
              {sectors.map(({ title, icon, color }, idx) => (
                <div
                  key={idx}
                  className={`inline-flex items-center gap-3 rounded-full bg-white px-4 py-2`}
                  style={{ border: `1px solid ${color}` }}
                >
                  {icon}
                  <span className="font-normal text-[#0A021D] text-[14px] leading-[120%] tracking-[1%] md:text-[16px]">
                    {title}
                  </span>
                </div>
              ))}
            </div>

            <div className="-space-y-3 mb-8 md:hidden">
              <div
                className="inline-flex items-center gap-3 rounded-full bg-white px-4 py-3 shadow-[0_6px_18px_rgba(0,0,0,0.12)]"
                style={{ border: `1px solid ${sectors[0].color}` }}
              >
                {sectors[0].icon}
                <span className="font-normal text-[#0A021D] text-[16px] leading-[120%] tracking-[1%]">
                  {sectors[0].title}
                </span>
              </div>

              <div
                className="inline-flex items-center gap-3 rounded-full bg-white px-4 py-3 shadow-[0_6px_18px_rgba(0,0,0,0.12)]"
                style={{ border: `1px solid ${sectors[1].color}` }}
              >
                {sectors[1].icon}
                <span className="font-normal text-[#0A021D] text-[16px] leading-[120%] tracking-[1%]">
                  {sectors[1].title}
                </span>
              </div>

              <div
                className="inline-flex items-center gap-3 rounded-full bg-white px-4 py-3 shadow-[0_6px_18px_rgba(0,0,0,0.12)]"
                style={{ border: `1px solid #CFCFCF` }}
              >
                <div className="-space-x-2 flex">
                  <OctopusSectorIconSVG color="#FA3F42" />
                  <OctopusSectorIconSVG color="#414141" />
                  <OctopusSectorIconSVG color="#3136B4" />
                  <OctopusSectorIconSVG color="#279474" />
                  <OctopusSectorIconSVG color="#EF773F" />
                </div>
                <span className="font-normal text-[#0A021D] text-[16px] leading-[120%] tracking-[1%]">
                  {t("mobile-more")}
                </span>
              </div>
            </div>
            <div className="md:hidden">
              <Button
                asChild
                variant="ctaOrange"
                className="w-fit rounded-lg font-medium text-[14px] text-black md:justify-start md:text-base"
              >
                <Link href="#">
                  <span>{t("cta-mobile")}</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CandidateSectorSection;
