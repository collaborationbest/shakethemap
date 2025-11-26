import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { changaOne } from "@/app/[locale]/font";
import { HomeWorkRoundedIconSVG } from "@/assets/icons/home-work-rounded";
import { WorkCaseFilledIconSVG } from "@/assets/icons/work-case-filled";
import { Button } from "@/components/ui/button";

const MainHero = () => {
  const t = useTranslations("Homepage.MainHero");
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#5EBFB6] via-[#B8C77A] to-[#F6B94A]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-8">
          <div className="py-8 pb-0 text-left sm:py-12 lg:py-16">
            <h1
              className={`${changaOne.className} font-[400] text-[40px] md:text-[64px]`}
              style={{
                lineHeight: "110%",
                letterSpacing: "1%",
                color: "#0A021D",
              }}
            >
              {t("title")}
            </h1>
            <p
              className="mt-4 max-w-[17rem] font-[400] text-[#24323A] text-sm sm:text-[16px] md:max-w-xl"
              style={{ lineHeight: "140%" }}
            >
              {t("subtitle")}
            </p>

            <div className="absolute bottom-6 z-20 flex flex-col gap-2 sm:flex-row md:static md:mt-6 md:gap-4">
              <Button
                asChild
                variant="ctaBlue"
                className="w-fit justify-start rounded-lg border-none px-4 font-normal text-[14px] md:h-14 md:px-6 md:text-base"
              >
                <Link href="/?type=candidate">
                  <span>{t("button-candidate")}</span>
                  <WorkCaseFilledIconSVG className="h-4 w-4" />
                </Link>
              </Button>

              <Button
                asChild
                variant="ctaOrange"
                className="w-fit justify-start rounded-lg px-4 font-normal text-[14px] text-black md:h-14 md:px-6 md:text-base"
              >
                <Link href="/?type=pro">
                  <span>{t("button-recruiter")}</span>
                  <HomeWorkRoundedIconSVG className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="-right-[7rem] relative flex justify-end md:right-auto">
            <Image
              src="/images/hero-smiling-man.png"
              alt={t("image-alt")}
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

export default MainHero;
