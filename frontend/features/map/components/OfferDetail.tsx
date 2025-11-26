// components/map/OfferDetail.tsx
"use client";

import { ArrowLeft, Building, MapPin, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { getDaysAgo } from "@/features/map/utils/map-utils";
import type { OfferPublic } from "@/features/offer/types/offer-public";
import { getOfferPublicUrl } from "@/features/offer/utils";

interface OfferDetailProps {
  offer: OfferPublic;
  onBack: () => void;
  onClose: () => void;
  formatAddress: (address: any, translation: (key: string) => string) => string;
  formatSalary: (salary: any, translation: (key: string) => string) => string;
  getTravelTime: (offer: OfferPublic) => string;
}

export function OfferDetail({ offer, onBack, formatAddress, getTravelTime }: OfferDetailProps) {
  const router = useRouter();
  const t = useTranslations("MapPage");
  const tu = useTranslations("getDaysAgo");
  const ta = useTranslations("formatAddress");

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between border-gray-200 border-b px-4">
        {/* Desktop: Back button + Title */}
        <Button variant="link" onClick={onBack} className="mr-2 hidden p-2 md:block">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="flex-1">
          <h2 className="font-bold text-gray-900 text-lg">{t("OfferDetail.title")}</h2>
        </div>
        {/* Mobile: Close button (X) / Desktop: empty */}
        <Button variant="ghost" onClick={onBack} className="p-2 hover:bg-gray-100 md:hidden">
          <X className="h-5 w-5" />
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4">
          {/* Titre et entreprise */}
          <div className="mb-4">
            <h3 className="mb-2 font-bold text-gray-900 text-xl">{offer.title}</h3>
            <div className="mb-2 flex items-center gap-2 text-gray-600">
              <Building className="h-4 w-4" />
              <span className="font-medium text-sm">{offer.companyName}</span>
            </div>
            <div className="mb-3 flex items-center gap-2 text-gray-600">
              <MapPin className="h-4 w-4" />
              <span className="text-sm">{formatAddress(offer.workLocation, ta)}</span>
              <span className="text-gray-400 text-sm">•</span>
              <span className="font-medium text-blue-600 text-sm">{getTravelTime(offer)}</span>
            </div>
            <span className="text-gray-500 text-xs">
              {t("OfferDetail.published", { date: getDaysAgo(offer.createdAt, tu) })}
            </span>
          </div>

          {/* Tags pour contrat et salaire */}
          <div className="mb-4 flex flex-wrap gap-2">
            <Badge className="bg-gray-100 px-4 py-2 text-gray-800">
              {offer.contractType || t("OfferDetail.contract_default")}
            </Badge>
            {offer.experienceRequired && (
              <Badge className="bg-gray-100 px-4 py-2 text-gray-800">
                {t("OfferDetail.experience_required")}: {offer.experienceRequired}{" "}
                {t("OfferDetail.years")}
              </Badge>
            )}
            {/* <Badge className="bg-gray-100 px-4 py-2 text-gray-800">
              {formatSalary(offer.salary)}
            </Badge> */}
          </div>

          {/* Description complète */}
          <div className="mb-6">
            <h4 className="mb-3 font-semibold text-gray-900">
              {t("OfferDetail.description_title")}
            </h4>
            <p className="text-gray-700 text-sm leading-relaxed">
              {offer.description || t("OfferDetail.no_description")}
            </p>
          </div>

          {/* Qualifications */}
          {offer.qualifications && (
            <div className="mb-6">
              <h4 className="mb-3 font-semibold text-gray-900">
                {t("OfferDetail.qualifications")}
              </h4>
              <p className="text-gray-700 text-sm leading-relaxed">{offer.qualifications}</p>
            </div>
          )}

          {/* Certifications */}
          {offer.certifications && (
            <div className="mb-6">
              <h4 className="mb-3 font-semibold text-gray-900">
                {t("OfferDetail.certifications")}
              </h4>
              <p className="text-gray-700 text-sm leading-relaxed">{offer.certifications}</p>
            </div>
          )}

          {/* Remarques */}
          {offer.remarks && (
            <div className="mb-6">
              <h4 className="mb-3 font-semibold text-gray-900">{t("OfferDetail.remarks")}</h4>
              <p className="text-gray-700 text-sm leading-relaxed">{offer.remarks}</p>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Boutons d'action fixés en bas */}
      <div className="border-gray-200 border-t bg-white p-4">
        <Button
          variant="outline"
          className="w-full border-2 border-black bg-white text-black hover:bg-gray-50"
          style={{ borderRadius: "12px" }}
          onClick={() => router.push(getOfferPublicUrl(offer))}
        >
          {t("OfferDetail.view_full_offer")}
        </Button>
      </div>
    </div>
  );
}
