"use client";

import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { toastInfo } from "@/hooks/use-toast";
import { Button } from "../../../components/ui/button";

export function CreditsWidget() {
  const t = useTranslations("RecruiterDashboard.credits");
  const handleBuyCredits = () => {
    toastInfo(t("toast_title"), t("toast_description"));
  };

  return (
    <Card>
      <CardContent className="p-4 text-center">
        <div className="space-y-2">
          <p className="text-gray-600 text-sm">{t("empty_desc")}</p>
          <p className="changa-one text-2xl text-gray-900">{t("empty_title")}</p>
          <Button onClick={handleBuyCredits}>{t("view_all")}</Button>
        </div>
      </CardContent>
    </Card>
  );
}
