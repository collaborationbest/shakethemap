import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { changaOne } from "@/app/[locale]/font";
import { HomeWorkRoundedIconSVG } from "@/assets/icons/home-work-rounded";
import { Button } from "@/components/ui/button";

const TryForFree = () => {
  const t = useTranslations("Homepage.RecruiterLanding.TryForFree");
  return (
    <section className="relative bg-gradient-to-r from-[#5EBFB6] via-[#B8C77A] to-[#F6B94A]">
      <div className="mx-auto max-w-7xl px-6 py-10 md:py-16">
        <div className="relative rounded-2xl bg-white">
          <Image
            src="/images/recruiter-hero-map.png"
            alt="Carte Luxembourg"
            width={1200}
            height={600}
            className="pointer-events-none absolute inset-0 h-full w-full rounded-2xl object-cover opacity-20"
            priority
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-6 md:grid-cols-2">
            <div className="p-6 md:p-8">
              <h3
                className={`${changaOne.className} font-[400] text-[32px] md:text-[40px]`}
                style={{ lineHeight: "110%", letterSpacing: "1%", color: "#0A021D" }}
              >
                {t("title")}
              </h3>

              <p className="mt-2 text-[#24323A] text-sm">{t("subtitle")}</p>
              <p className="mt-1 font-semibold text-[#0A021D]">{t("offer")}</p>
              <p className="mt-1 text-[#24323A] text-sm">{t("desc")}</p>

              <ul className="mt-4 space-y-2 text-[#0A021D] text-sm">
                <li>{t("benefit_1")}</li>
                <li>{t("benefit_2")}</li>
                <li>{t("benefit_3")}</li>
                <li>{t("benefit_4")}</li>
              </ul>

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

            <div className="relative flex justify-center md:justify-end">
              <Image
                src="/images/try-for-free-woman.png"
                alt="Illustration"
                width={420}
                height={360}
                priority
                className="relative z-10 hidden h-auto w-auto object-contain md:block"
              />
              <Image
                src="/images/try-for-free-woman-mobile.png"
                alt="Illustration"
                width={420}
                height={360}
                priority
                className="relative z-10 h-auto w-auto object-contain md:hidden"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TryForFree;
