"use client";

import { ArrowRight, Eye } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { applicationService } from "@/features/application/services/applicationService";
import type { Application } from "@/features/application/types/application";
import { getStatusColor } from "@/features/application/utils/color";
import { getStatusLabel } from "@/features/application/utils/status";
import { getOfferPublicUrl } from "@/features/offer/utils/get-offer-public-url";

export function ApplicationsWidget() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const t = useTranslations("ClientDashboard");
  const tc = useTranslations("application");

  useEffect(() => {
    async function fetchApplications() {
      try {
        const data = await applicationService.getMyApplications();
        setApplications(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erreur lors du chargement des candidatures");
      } finally {
        setLoading(false);
      }
    }

    fetchApplications();
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between font-semibold text-xl">
          <div className="flex items-center gap-2">{t("applications.title")}</div>
          <Link href="/applications" className="basic-link flex items-center gap-1 hover:underline">
            {t("applications.view_all")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </CardTitle>
      </CardHeader>
      <CardContent className="px-0">
        <ScrollArea className="h-24">
          <div className="px-6">
            {loading ? (
              <div className="flex h-[100px] items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-gray-900 border-b-2"></div>
              </div>
            ) : error ? (
              <div className="flex h-[100px] items-center justify-center text-center">
                <div>
                  <p className="mb-2 text-red-600">{t("applications.error_title")}</p>
                  <p className="text-gray-600 text-sm">{error}</p>
                </div>
              </div>
            ) : applications.length === 0 ? (
              <div className="flex h-[100px] items-center justify-center text-center">
                <div>
                  <p className="mb-2 text-gray-600">{t("applications.empty_title")}</p>
                  <p className="text-gray-500 text-sm">{t("applications.empty_desc")}</p>
                </div>
              </div>
            ) : (
              <div className="space-y-4 pr-2">
                {applications.slice(0, 4).map((application) => (
                  <div
                    key={application.id}
                    className="flex items-center justify-between border-b bg-white p-4"
                    style={{ borderBottomColor: "#ECECEC" }}
                  >
                    <div className="min-w-0 max-w-[55%] flex-1">
                      <h4 className="font-semibold text-base text-gray-900">
                        {application.offer.title}
                      </h4>
                      <p className="mt-1 truncate text-gray-600 text-sm">
                        {application.offer.companyName}
                        {application.offer.workLocation &&
                          ` - ${application.offer.workLocation.postcode || application.offer.workLocation.country}`}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge
                        className={`px-2 py-1 text-xs ${getStatusColor(application.status)}`}
                        variant="secondary"
                      >
                        {getStatusLabel(application.status, tc)}
                      </Badge>
                      <Link href={getOfferPublicUrl(application.offer)}>
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-2 border-black bg-white text-black hover:bg-gray-50"
                          style={{ borderRadius: "16px" }}
                        >
                          {t("applications.view_offer")}
                          <Eye className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
