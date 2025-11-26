"use client";

import { ArrowLeft, Eye } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { offerService } from "@/features/offer/services/offerService";
import type { Offer } from "@/features/offer/types/offer";
import { getOfferPublicUrl } from "@/features/offer/utils";
import { formatDate } from "@/lib/utils/format-date";

export default function OffersPage() {
  const router = useRouter();
  const t = useTranslations("recruiterOffers");
  const [offers, setOffers] = useState<Offer[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadOffers = async () => {
      try {
        setLoading(true);
        const myOffers = await offerService.getMyOffers();
        setOffers(myOffers);
      } catch (err: any) {
        console.error("Error loading offers:", err);
        setError(err.message || t("error"));
      } finally {
        setLoading(false);
      }
    };

    loadOffers();
  }, []);

  const gotoOffer = (offer: Offer) => {
    router.push(getOfferPublicUrl(offer));
  };

  const handlePauseOffer = (id: string | undefined) => {
    console.log(`Mettre en pause l'offre ${id}`);
  };

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header avec bouton retour */}
        <div className="mb-6 flex items-center gap-3 md:mb-8 md:gap-4">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="flex-shrink-0 p-2 hover:bg-gray-100"
            style={{ borderRadius: "16px" }}
          >
            <ArrowLeft className="h-4 w-4 md:h-5 md:w-5" />
          </Button>
          <div className="min-w-0">
            <h1 className="changa-one break-words font-bold text-2xl text-gray-900 md:text-4xl lg:text-5xl xl:text-[56px]">
              {t("title")}
            </h1>
            <p className="mt-1 text-gray-600 text-sm md:text-base">{t("subtitle")}</p>
          </div>
        </div>

        {/* Tableau des offres */}
        {loading ? (
          <Card>
            <CardContent>
              <div className="py-8 text-center">
                <p className="text-gray-600 text-sm md:text-base">{t("loading")}</p>
              </div>
            </CardContent>
          </Card>
        ) : error ? (
          <Card>
            <CardContent>
              <div className="py-8 text-center">
                <p className="mb-2 text-red-600">{t("error")}</p>
                <p className="text-gray-600 text-sm">{error}</p>
              </div>
            </CardContent>
          </Card>
        ) : !offers || offers.length === 0 ? (
          <Card>
            <CardContent>
              <div className="py-8 text-center">
                <p className="mb-2 text-gray-600">{t("no_offers")}</p>
                <p className="text-gray-500 text-sm">{t("no_offers_description")}</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Vue mobile - Cards */}
            <div className="flex flex-col gap-4 md:hidden">
              {offers.map((offer) => (
                <Card key={offer.id}>
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div>
                        <h3 className="font-semibold text-base text-gray-900">{offer.title}</h3>
                        {offer.description && (
                          <p className="mt-1 line-clamp-2 text-gray-500 text-xs">
                            {offer.description}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-gray-500">{t("card.company")}</span>
                          <p className="font-medium text-gray-900">
                            {offer.companyName || t("not_specified")}
                          </p>
                        </div>
                        <div>
                          <span className="text-gray-500">{t("card.contract")}</span>
                          <p className="font-medium text-gray-900">
                            {offer.contractType || t("not_specified")}
                          </p>
                        </div>
                        <div>
                          <span className="text-gray-500">{t("card.published_on")}</span>
                          <p className="font-medium text-gray-900">{formatDate(offer.createdAt)}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">{t("card.status")}</span>
                          <p className="font-medium text-green-600">{t("status.active")}</p>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2 pt-2">
                        <Button
                          size="sm"
                          onClick={() => gotoOffer(offer)}
                          className="w-full border-0 bg-gray-200 text-black text-xs hover:bg-gray-300"
                          style={{ borderRadius: "16px" }}
                        >
                          {t("actions.view_offer")}
                          <Eye className="ml-2 h-3 w-3" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handlePauseOffer(offer.id)}
                          className="w-full border-2 border-black bg-white text-black text-xs hover:bg-gray-50"
                          style={{ borderRadius: "16px" }}
                        >
                          {t("actions.pause_offer")}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Vue desktop - Tableau */}
            <Card className="hidden md:block">
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-gray-200 border-b">
                        <th className="px-4 py-4 text-left font-semibold text-gray-900 text-sm">
                          {t("table.offer")}
                        </th>
                        <th className="px-4 py-4 text-left font-semibold text-gray-900 text-sm">
                          {t("table.company")}
                        </th>
                        <th className="px-4 py-4 text-left font-semibold text-gray-900 text-sm">
                          {t("table.published_on")}
                        </th>
                        <th className="px-4 py-4 text-left font-semibold text-gray-900 text-sm">
                          {t("table.contract")}
                        </th>
                        <th className="px-4 py-4 text-left font-semibold text-gray-900 text-sm">
                          {t("table.status")}
                        </th>
                        <th className="px-4 py-4 text-left font-semibold text-gray-900 text-sm">
                          {t("table.actions")}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {offers.map((offer) => (
                        <tr
                          key={offer.id}
                          className="border-gray-100 border-b transition-colors hover:bg-gray-50"
                        >
                          <td className="px-4 py-4">
                            <h3 className="font-medium text-gray-900 text-sm">{offer.title}</h3>
                            {offer.description && (
                              <p className="mt-1 line-clamp-2 text-gray-500 text-xs">
                                {offer.description}
                              </p>
                            )}
                          </td>
                          <td className="px-4 py-4 text-gray-600 text-sm">
                            {offer.companyName || t("not_specified")}
                          </td>
                          <td className="px-4 py-4 text-gray-600 text-sm">
                            {formatDate(offer.createdAt)}
                          </td>
                          <td className="px-4 py-4 text-gray-600 text-sm">
                            {offer.contractType || t("not_specified")}
                          </td>
                          <td className="px-4 py-4">
                            <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 font-medium text-green-800 text-xs">
                              {t("status.active")}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2">
                              <Button
                                size="sm"
                                onClick={() => gotoOffer(offer)}
                                className="border-0 bg-gray-200 text-black text-xs hover:bg-gray-300"
                                style={{ borderRadius: "16px" }}
                              >
                                {t("actions.view_offer")}
                                <Eye className="ml-2 h-3 w-3" />
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handlePauseOffer(offer.id)}
                                className="border-2 border-black bg-white text-black text-xs hover:bg-gray-50"
                                style={{ borderRadius: "16px" }}
                              >
                                {t("actions.pause_offer")}
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
