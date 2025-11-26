import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { changaOne } from "@/app/[locale]/font";
import { Button } from "@/components/ui/button";

const CandidateChatSection = () => {
  const t = useTranslations("Homepage.ChatSection");
  return (
    <div className="overflow-hidden pt-10 md:overflow-visible md:px-2 md:py-10">
      <h2
        className={`${changaOne.className} px-6 font-[400] text-[40px] md:px-4`}
        style={{ lineHeight: "110%", letterSpacing: "1%", color: "#0A021D" }}
      >
        {t("title")}
      </h2>
      <p
        className="mt-4 px-6 font-[400] text-[#24323A] text-sm sm:text-[16px] md:px-4"
        style={{ lineHeight: "140%" }}
      >
        {t("description-desktop")}
      </p>
      <div className="relative z-30 overflow-hidden px-4 pb-60 md:static md:flex md:overflow-visible md:pb-0">
        <div className="z-20 mt-6">
          <Image
            src="/images/chat-illustration.png"
            alt={t("image-alt")}
            priority
            width={500}
            height={480}
            className="md:-left-5 relative z-20 h-auto w-full object-contain md:w-[95%]"
          />

          <div className="mt-4 px-2 md:mt-0 md:px-0">
            <Button
              asChild
              variant="ctaBlue"
              className="relative z-20 w-fit justify-start rounded-lg border-none px-4 font-normal text-[14px] md:px-6 md:text-base"
            >
              <Link href="/register">
                <span>{t("button-create-profile")}</span>
              </Link>
            </Button>
          </div>
        </div>

        <div className="absolute md:relative">
          <Image
            src="/images/woman-in-chat.png"
            alt={t("image-alt")}
            width={480}
            height={480}
            priority
            className="md:-bottom-20 relative right-0 bottom-32 z-10 rounded-xl object-contain md:right-24"
          />
        </div>
      </div>
    </div>
  );
};

export default CandidateChatSection;
