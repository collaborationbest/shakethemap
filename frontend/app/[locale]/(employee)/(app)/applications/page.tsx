"use client";

import { ArrowLeft, Building, Calendar, Eye } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import ApplicationTableSkeleton from "@/features/application/components/ApplicationTableSkeleton";
import ConfirmDeleteApplication from "@/features/application/components/ConfirmDeleteApplication";
import useApplication from "@/features/application/hooks/useApplication";
import { useCandidateApplicationStore } from "@/features/application/store/candidateApplicationStore";
import { ApplicationStatus } from "@/features/application/types/application-status";
import { getStatusColor } from "@/features/application/utils/color";
import { getStatusLabel } from "@/features/application/utils/status";
import { getOfferPublicUrl } from "@/features/offer/utils";
import { formatLocaleDate } from "@/lib/utils/format-date";

export default function ApplicationsPage() {
  const router = useRouter();
  const t = useTranslations("application");
  const { loading, error, fetchApplications } = useApplication();
  const { applications } = useCandidateApplicationStore();

  useEffect(() => {
    fetchApplications();
  }, []);

  return (
    <div className="min-h-screen p-3 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header avec bouton retour */}
        <div className="mb-4 flex items-start gap-3 md:mb-8 md:items-center md:gap-4">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="mt-1 flex-shrink-0 p-2 hover:bg-gray-100 md:mt-0"
            style={{ borderRadius: "16px" }}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="min-w-0 flex-1">
            <h1 className="changa-one font-bold text-2xl text-gray-900 md:text-[56px]">
              {t("title")}
            </h1>
            <p className="mt-1 text-gray-600 text-sm md:mt-3 md:text-base">{t("subtitle")}</p>
          </div>
        </div>

        {/* Contenu des candidatures */}
        {loading ? (
          <ApplicationTableSkeleton />
        ) : error ? (
          <Card>
            <CardContent className="py-12 md:py-20">
              <div className="text-center">
                <p className="mb-4 font-medium text-red-600 text-sm md:text-base">{t("error")}</p>
                <p className="mb-6 text-gray-600 text-sm md:text-base">{error}</p>
                <Button
                  onClick={() => fetchApplications()}
                  className="bg-gray-200 text-black hover:bg-gray-300"
                  style={{ borderRadius: "16px" }}
                >
                  {t("retry")}
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : applications.length === 0 ? (
          <Card>
            <CardContent className="py-12 md:py-20">
              <div className="text-center">
                <Building className="mx-auto mb-4 h-12 w-12 text-gray-400 md:h-16 md:w-16" />
                <h3 className="mb-2 font-semibold text-base text-gray-900 md:text-lg">
                  {t("no_applications")}
                </h3>
                <p className="mb-6 text-gray-600 text-sm md:text-base">
                  {t("no_applications_description")}
                </p>
                <Link href="/map">
                  <Button
                    className="bg-gray-200 text-black hover:bg-gray-300"
                    style={{ borderRadius: "16px" }}
                  >
                    {t("explore_offers")}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Vue mobile en cartes */}
            <div className="space-y-3 md:hidden">
              {applications.map((application) => (
                <Card key={application.id} className="overflow-hidden">
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      {/* En-tête avec titre et statut */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <h3 className="font-semibold text-gray-900 text-sm leading-tight">
                            {application.offer.title}
                          </h3>
                          <p className="mt-1 flex items-center gap-1 text-gray-600 text-xs">
                            <Building className="h-3 w-3 flex-shrink-0" />
                            <span className="truncate">{application.offer.companyName}</span>
                          </p>
                        </div>
                        <Badge
                          className={`flex-shrink-0 px-2 py-1 text-xs ${getStatusColor(application.status)}`}
                          variant="secondary"
                        >
                          {getStatusLabel(application.status, t)}
                        </Badge>
                      </div>

                      {/* Informations */}
                      <div className="space-y-2 border-gray-100 border-t pt-3">
                        <div className="flex items-center gap-2 text-gray-600 text-xs">
                          <Calendar className="h-3.5 w-3.5 flex-shrink-0" />
                          <span className="font-medium">{t("table.application_date")}:</span>
                          <span>{formatLocaleDate(application.createdAt)}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 text-xs">
                          <span className="font-medium">{t("table.contract_type")}:</span>
                          <span>{application.offer.contractType || "Non spécifié"}</span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2 border-gray-100 border-t pt-3">
                        <Link href={getOfferPublicUrl(application.offer)} className="flex-1">
                          <Button
                            size="sm"
                            className="w-full border-0 bg-gray-200 text-black hover:bg-gray-300"
                            style={{ borderRadius: "16px" }}
                          >
                            <Eye className="mr-1.5 h-3.5 w-3.5" />
                            {t("table.actions.view")}
                          </Button>
                        </Link>
                        <ConfirmDeleteApplication
                          disabled={application.status === ApplicationStatus.CANCELLED}
                          applicationId={application.id}
                          offerId={application.offer.id}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Vue desktop en tableau */}
            <Card className="hidden md:block">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{t("table.offer")}</TableHead>
                        <TableHead>{t("status.title")}</TableHead>
                        <TableHead>{t("table.application_date")}</TableHead>
                        <TableHead>{t("table.contract_type")}</TableHead>
                        <TableHead>{t("table.actions.title")}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {applications.map((application) => (
                        <TableRow key={application.id}>
                          <TableCell>
                            <h3 className="font-medium text-gray-900">{application.offer.title}</h3>
                            <p className="flex items-center gap-1 text-gray-600 text-sm">
                              <Building className="h-3 w-3" />
                              {application.offer.companyName}
                            </p>
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={`px-2 py-1 text-xs ${getStatusColor(application.status)}`}
                              variant="secondary"
                            >
                              {getStatusLabel(application.status, t)}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-gray-600">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {formatLocaleDate(application.createdAt)}
                            </div>
                          </TableCell>
                          <TableCell className="text-gray-600">
                            {application.offer.contractType || "Non spécifié"}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Link href={getOfferPublicUrl(application.offer)}>
                                <Button
                                  size="sm"
                                  className="border-0 bg-gray-200 text-black hover:bg-gray-300"
                                  style={{ borderRadius: "16px" }}
                                >
                                  <Eye className="mr-1 h-3 w-3" />
                                  {t("table.actions.view")}
                                </Button>
                              </Link>
                              <ConfirmDeleteApplication
                                disabled={application.status === ApplicationStatus.CANCELLED}
                                applicationId={application.id}
                                offerId={application.offer.id}
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
