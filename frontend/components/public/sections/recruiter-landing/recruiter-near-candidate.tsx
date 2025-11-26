import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { changaOne } from "@/app/[locale]/font";
import { ChatIconSVG } from "@/assets/icons/chat";
import { WorkCaseFilledBlackIconSVG } from "@/assets/icons/work-case-filled-black";
import { Button } from "@/components/ui/button";

type CandidateCardProps = {
  name: string;
  role: string;
  imageSrc: string;
  className?: string;
  t?: (k: string, values?: Record<string, any>) => string;
};

const CandidateCard = ({ name, role, imageSrc, className, t }: CandidateCardProps) => {
  return (
    <div className={`rounded-2xl bg-white p-4 shadow-sm ${className || ""} z-20`}>
      <div className="flex flex-col items-center">
        <Image
          src={imageSrc}
          alt={`${name}`}
          width={180}
          height={180}
          className="h-40 w-40 rounded-full object-cover"
        />
        <div className="mt-3 text-center">
          <p className={`font-semibold text-[#0A021D] text-base`}>{name}</p>
          <p className="text-[#24323A] text-sm">{role}</p>
        </div>

        <div className="mt-4 flex w-full flex-col gap-2">
          <Button
            asChild
            variant="ctaOrange"
            className="w-full justify-center rounded-lg px-4 font-medium text-[14px] text-black"
          >
            <Link href="/r/candidates">
              <span>{t ? t("contact", { name }) : `Contacter ${name}`}</span>
              <ChatIconSVG className="h-4 w-4" />
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            className="w-full justify-center rounded-lg font-medium"
          >
            <Link href="/r/candidates">{t ? t("view_profile") : "Voir le profil"}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

const RecruiterNearCandidate = () => {
  const t = useTranslations("Homepage.RecruiterLanding.NearCandidate");
  return (
    <section className="bg-[#EAB245]">
      <div className="relative mx-auto max-w-7xl px-6 py-10 md:py-16">
        <div className="grid grid-cols-1 items-start gap-0 md:grid-cols-5 md:gap-8">
          <div className="col-span-1 md:col-span-2">
            <h2
              className={`${changaOne.className} font-[400] text-[32px] md:text-[40px]`}
              style={{ lineHeight: "110%", letterSpacing: "1%", color: "#0A021D" }}
            >
              {t("title")}
            </h2>
            <div className="mt-3 space-y-3">
              <div>
                <p className={`font-semibold text-[#0A021D] text-[20px] ${changaOne.className}`}>
                  {t("bullet_1_title")}
                </p>
                <p className="text-[#24323A] text-sm">{t("bullet_1_desc")}</p>
              </div>
              <div>
                <p className={`font-semibold text-[#0A021D] text-[20px] ${changaOne.className}`}>
                  {t("bullet_2_title")}
                </p>
                <p className="text-[#24323A] text-sm">{t("bullet_2_desc")}</p>
              </div>
            </div>

            <Button
              asChild
              variant="ctaWhite"
              className="mt-6 w-fit justify-start rounded-lg px-4 font-normal text-[14px] text-black md:h-14 md:px-6 md:text-base"
            >
              <Link href="/register/pro">
                <span>{t("cta")}</span>
                <WorkCaseFilledBlackIconSVG className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="relative col-span-1 md:col-span-3">
            <div className="hidden md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-3">
              <CandidateCard
                name={t("cards.0.name")}
                role={t("cards.0.role")}
                imageSrc="/images/candidate-1.png"
                t={t}
              />
              <CandidateCard
                name={t("cards.1.name")}
                role={t("cards.1.role")}
                imageSrc="/images/candidate-2.png"
                t={t}
              />
              <CandidateCard
                name={t("cards.2.name")}
                role={t("cards.2.role")}
                imageSrc="/images/candidate-3.png"
                t={t}
              />
            </div>

            <div className="relative h-[460px] md:hidden">
              <div className="-rotate-[4deg] absolute top-16 left-0 z-10">
                <CandidateCard
                  name={t("cards.0.name")}
                  role={t("cards.0.role")}
                  imageSrc="/images/candidate-1.png"
                  className="w-[220px] shadow-md"
                  t={t}
                />
              </div>
              <div className="-translate-x-1/2 absolute top-[4.5rem] left-1/2 z-30">
                <CandidateCard
                  name={t("cards.1.name")}
                  role={t("cards.1.role")}
                  imageSrc="/images/candidate-2.png"
                  className="w-[220px] shadow-lg"
                  t={t}
                />
              </div>
              <div className="absolute top-20 right-0 z-40 rotate-[4deg]">
                <CandidateCard
                  name={t("cards.2.name")}
                  role={t("cards.2.role")}
                  imageSrc="/images/candidate-3.png"
                  className="w-[220px] shadow-md"
                  t={t}
                />
              </div>
            </div>

            <Image
              src="/images/green-brush.png"
              alt="Decorative brush"
              width={700}
              height={180}
              className="-bottom-10 md:-bottom-[76px] -right-10 md:-right-[20px] pointer-events-none absolute z-0 w-[500px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecruiterNearCandidate;
