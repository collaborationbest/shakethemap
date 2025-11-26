import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { changaOne } from "@/app/[locale]/font";
import { HomeWorkRoundedIconSVG } from "@/assets/icons/home-work-rounded";
import { Button } from "@/components/ui/button";

const RecruiterChat = () => {
  const t = useTranslations("Homepage.RecruiterLanding.Chat");
  return (
    <section className="relative bg-[#29706A]">
      <div className="mx-auto max-w-7xl px-6 py-10 md:py-16">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
          <div className="order-1 flex justify-center md:justify-start">
            <Image
              src="/images/recruiter-chat-illustration.png"
              alt="Interface de messagerie recruteur"
              width={760}
              height={470}
              priority
              className="rounded-xl"
            />
          </div>

          <div className="order-2">
            <h2
              className={`${changaOne.className} font-[400] text-[32px] md:text-[40px]`}
              style={{ lineHeight: "110%", letterSpacing: "1%", color: "#FFFCF7" }}
            >
              {t("title")}
            </h2>
            <p className="mt-2 font-[400] text-[#DDE7EB] text-sm md:text-base">{t("subtitle")}</p>

            <div className="mt-4 space-y-3">
              <div>
                <p className="font-semibold text-[#FFFCF7] md:text-base">{t("bullet_1_title")}</p>
                <p className="text-[#DDE7EB] text-sm">{t("bullet_1_desc")}</p>
              </div>

              <div>
                <p className="font-semibold text-[#FFFCF7] md:text-base">{t("bullet_2_title")}</p>
                <p className="text-[#DDE7EB] text-sm">{t("bullet_2_desc")}</p>
              </div>

              <div>
                <p className="font-semibold text-[#FFFCF7] md:text-base">{t("bullet_3_title")}</p>
                <p className="text-[#DDE7EB] text-sm">{t("bullet_3_desc")}</p>
              </div>
            </div>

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
    </section>
  );
};

export default RecruiterChat;
