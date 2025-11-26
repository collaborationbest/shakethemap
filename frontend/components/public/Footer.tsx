"use client";

import { Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { FacebookFilledIconSVG } from "@/assets/icons/facebook-filled";
import { InstagramFilledIconSVG } from "@/assets/icons/instagram-filled";
import { LinkedInFilledIconSVG } from "@/assets/icons/linkedin-filled";

export default function Footer() {
  const t = useTranslations("Homepage.Footer");

  return (
    <footer className="border-[#ECECEC] border-t bg-[#F5F3EE] text-[#0A021D]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="space-y-16 py-12 lg:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
            <div className="space-y-4 md:col-span-2">
              <Image
                src="/logo.svg"
                alt={t("logo-alt")}
                width={300}
                height={90}
                className="h-20 w-auto"
              />
              <p className="text-[#24323A] text-sm leading-relaxed sm:text-base">
                {t("description")}
              </p>
            </div>

            <div className="space-y-6">
              <div className="space-y-3">
                <h4 className="font-semibold text-base">{t("contactTitle")}</h4>
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 ring-1 ring-[#D8D8D8]">
                  <Mail className="h-4 w-4 text-[#EAB245]" />
                  <span className="text-sm sm:text-base">{t("email")}</span>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-base">{t("socialTitle")}</h4>
                <div className="flex items-center gap-4 text-[#0A021D]">
                  <Link href="#" aria-label="LinkedIn">
                    <LinkedInFilledIconSVG />
                  </Link>
                  <Link href="#" aria-label="Facebook">
                    <FacebookFilledIconSVG />
                  </Link>
                  <Link href="#" aria-label="Instagram">
                    <InstagramFilledIconSVG />
                  </Link>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="mb-2 font-semibold text-base">{t("candidateTitle")}</h4>
                <ul className="space-y-2 text-sm sm:text-base">
                  <li>
                    <Link href="/register/employee" className="hover:text-black">
                      {t("candidateDashboard")}
                    </Link>
                  </li>
                  <li>
                    <Link href="/map" className="hover:text-black">
                      {t("candidateMap")}
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="mb-2 font-semibold text-base">{t("recruiterTitle")}</h4>
                <ul className="space-y-2 text-sm sm:text-base">
                  <li>
                    <Link href="/register/pro" className="hover:text-black">
                      {t("recruiterEmployerSpace")}
                    </Link>
                  </li>
                  <li>
                    <Link href="/create-offer" className="hover:text-black">
                      {t("recruiterCreateOffer")}
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-2 text-[#24323A] text-sm md:flex-row md:gap-6">
            <Link href="/legal/terms" className="underline hover:text-black">
              Conditions générales
            </Link>
            <Link href="/legal/privacy" className="underline hover:text-black">
              Politique de confidentialité
            </Link>
            <Link href="/legal/cookies" className="underline hover:text-black">
              Gestion des cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
