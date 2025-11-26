"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { SearchCriteriaForm } from "@/features/profile/components/SearchCriteriaForm";

export default function SearchCriteriaPage() {
  const router = useRouter();
  const t = useTranslations("SearchCriteria");

  return (
    <div className="min-h-screen p-3 md:p-6 lg:p-8">
      <div className="mx-auto max-w-4xl">
        {/* Header avec bouton retour */}
        <div className="mb-4 flex items-center gap-2 md:mb-8 md:gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
            className="flex-shrink-0 hover:bg-gray-100"
            style={{ borderRadius: "16px" }}
          >
            <ArrowLeft className="h-4 w-4 md:h-5 md:w-5" />
          </Button>
          <div className="min-w-0">
            <h1 className="changa-one truncate font-bold text-2xl text-gray-900 md:text-4xl lg:text-5xl">
              {t("title")}
            </h1>
            <p className="mt-0.5 truncate text-gray-600 text-xs md:mt-1 md:text-base">
              {t("subtitle")}
            </p>
          </div>
        </div>

        {/* Formulaire */}
        <SearchCriteriaForm />
      </div>
    </div>
  );
}
