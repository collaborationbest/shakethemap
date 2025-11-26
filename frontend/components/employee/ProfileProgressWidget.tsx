"use client";

import { Check, ChevronDown, ChevronUp, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { type ChecklistItem, getEmployeeChecklist } from "@/lib/api/checklist";
import { Button } from "../ui/button";

export function ProfileProgressWidget() {
  const [showChecklist, setShowChecklist] = useState(false);
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const t = useTranslations("ClientDashboard");

  useEffect(() => {
    const fetchChecklist = async () => {
      try {
        setIsLoading(true);
        const response = await getEmployeeChecklist();
        console.log(response);
        setChecklistItems(response || []);
      } catch (err) {
        setError("Erreur lors du chargement de la checklist");
        console.error("Error fetching checklist:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchChecklist();
  }, []);

  const progressPercentage =
    checklistItems.length > 0
      ? Math.round(
          (checklistItems.filter((item) => item.isCompleted).length / checklistItems.length) * 100,
        )
      : 0;

  const handleActionClick = (actionUrl?: string) => {
    if (actionUrl) {
      router.push(actionUrl);
    }
  };

  return (
    <div className="relative">
      <Card>
        <CardContent className="p-6">
          {/* Barre de progression avec styles personnalisés */}
          <div className="mb-4">
            <div
              className="h-3 w-full overflow-hidden rounded-full"
              style={{ backgroundColor: "#FFED00" }}
            >
              <div
                className="h-full rounded-full transition-all duration-300 ease-in-out"
                style={{
                  width: `${progressPercentage}%`,
                  backgroundColor: "#1D0F02",
                }}
              />
            </div>
          </div>

          {/* Contenu en dessous */}
          <div className="flex items-start justify-between gap-4">
            {/* Pourcentage à gauche */}
            <div className="flex-shrink-0 text-center">
              <div
                className="changa-one text-gray-900"
                style={{
                  fontSize: "56px",
                  fontWeight: 400,
                  lineHeight: "100%",
                  letterSpacing: "1%",
                }}
              >
                {progressPercentage}%
              </div>
              <p className="mt-1 text-gray-700 text-sm">{t("profile_progress.percent_label")}</p>
            </div>

            {/* Texte à droite */}
            <div className="flex-1">
              <p className="mb-3 text-gray-700 text-sm leading-relaxed">
                {t("profile_progress.description")}
              </p>
              <Button
                onClick={() => setShowChecklist(!showChecklist)}
                className="flex items-center gap-1 text-black text-sm underline hover:no-underline"
              >
                {t("profile_progress.view_checklist")}
                {showChecklist ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Widget Checklist */}
      {showChecklist && (
        <Card className="slide-in-from-top-2 absolute top-full right-0 left-0 z-50 mt-4 animate-in shadow-xl duration-300">
          <CardContent className="p-6">
            <h3 className="mb-4 font-semibold text-gray-900 text-lg">
              {t("profile_progress.checklist_title")}
            </h3>
            <div className="space-y-3">
              {isLoading ? (
                <div className="flex items-center justify-center p-4">
                  <div className="text-gray-500 text-sm">{t("profile_progress.loading")}</div>
                </div>
              ) : error ? (
                <div className="flex items-center justify-center p-4">
                  <div className="text-red-500 text-sm">{error}</div>
                </div>
              ) : (
                checklistItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-gray-50"
                  >
                    <div
                      className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full ${
                        item.isCompleted ? "bg-green-500 text-white" : "bg-gray-200 text-gray-400"
                      }`}
                    >
                      {item.isCompleted ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                    </div>
                    <span
                      className={`text-sm ${
                        item.isCompleted ? "text-gray-900 line-through" : "text-gray-700"
                      }`}
                    >
                      {item.title}
                    </span>
                    {!item.isCompleted && item.actionUrl && (
                      <Button
                        onClick={() => handleActionClick(item.actionUrl)}
                        className="ml-auto text-blue-600 text-xs underline hover:text-blue-800"
                      >
                        {t("profile_progress.complete_action")}
                      </Button>
                    )}
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
