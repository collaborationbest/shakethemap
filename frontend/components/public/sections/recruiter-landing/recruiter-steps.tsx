import Link from "next/link";
import { useTranslations } from "next-intl";
import { changaOne } from "@/app/[locale]/font";
import { OctopusBlackSVG } from "@/assets/icons/octopus-black";
import { Button } from "@/components/ui/button";

const RecruiterSteps = () => {
  const t = useTranslations("Homepage.RecruiterLanding.Steps");
  const items = Array.from({ length: 3 }).map((_, i) => ({
    step: i + 1,
    title: t(`items.${i}.title`),
    desc: t(`items.${i}.desc`),
  }));
  return (
    <section className="relative bg-gradient-to-r from-[#CBE5E6] to-[#F8E8C6]">
      <div className="mx-auto max-w-7xl px-6 py-10 md:py-16">
        <h2
          className={`${changaOne.className} font-[400] text-[40px]`}
          style={{ lineHeight: "110%", letterSpacing: "1%", color: "#0A021D" }}
        >
          {t("title")}
        </h2>
        <p
          className="mt-2 font-[400] text-[#24323A] text-sm sm:text-[16px]"
          style={{ lineHeight: "140%" }}
        >
          {t("description")}
        </p>

        <div className="relative mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {items.map(({ step, title, desc }) => (
            <div
              key={step}
              className="relative rounded-2xl border border-white/70 bg-white/10 p-6 hover:bg-white"
            >
              <div
                className={`${changaOne.className} font-[400] text-[#0A021D] text-[36px] leading-none`}
              >
                {step}.
              </div>
              <h3
                className={`${changaOne.className} mt-2 font-[400] text-[#0A021D] text-[28px] leading-tight md:text-[32px]`}
              >
                {title}
              </h3>
              <p className="mt-2 text-[#24323A] text-sm">{desc}</p>
            </div>
          ))}

          <div className="md:-top-[5rem] pointer-events-none absolute hidden md:right-6 md:block">
            <OctopusBlackSVG className="h-[80px] w-[250px] opacity-90" />
          </div>
        </div>

        <Button
          asChild
          variant="ctaOrange"
          className="mt-6 w-fit justify-start rounded-lg border-none px-4 font-normal text-[14px] text-black shadow-sm md:h-14 md:px-6 md:text-base"
        >
          <Link href="/register/pro">
            <span>{t("cta")}</span>
          </Link>
        </Button>
      </div>
    </section>
  );
};

export default RecruiterSteps;
