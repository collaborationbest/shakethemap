"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function FooterPreLaunch() {
  const t = useTranslations("Homepage.Footer");

  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <Image
            src="/logo.svg"
            alt={t("logo-alt")}
            width={200}
            height={60}
            className="h-12 w-auto brightness-0 invert"
          />
        </div>

        {/* Navigation Links */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-6 text-sm">
          <Link href="#" className="text-gray-300 transition-colors hover:text-white">
            {t("legal_notice")}
          </Link>
          <span className="text-gray-600">|</span>
          <Link href="#" className="text-gray-300 transition-colors hover:text-white">
            {t("contact")}
          </Link>
          <span className="text-gray-600">|</span>
          <Link href="#" className="text-gray-300 transition-colors hover:text-white">
            {t("social_networks")}
          </Link>
          <span className="text-gray-600">|</span>
          <Link href="#" className="text-gray-300 transition-colors hover:text-white">
            {t("prelaunch_rules")}
          </Link>
        </div>

        {/* Contact Info */}
        <div className="mb-6 flex flex-wrap items-center justify-center gap-6 text-gray-400 text-sm">
          <a
            href={`tel:${t("phone").replace(/\s/g, "")}`}
            className="transition-colors hover:text-white"
          >
            {t("phone")}
          </a>
          <span className="text-gray-600">|</span>
          <a href={`mailto:${t("email")}`} className="transition-colors hover:text-white">
            {t("email")}
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center text-gray-500 text-xs">
          © {new Date().getFullYear()} ShakeTheMap. {t("copyright")}.
        </div>
      </div>
    </footer>
  );
}
