"use client";

import { ArrowLeft, CheckCircle, XCircle } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { verifyEmail } from "@/lib/api/users";

type VerifyEmailPageProps = {
  settingsPath: string;
  accountInfoPath: string;
};

export default function VerifyEmailPageComponent({
  settingsPath,
  accountInfoPath,
}: VerifyEmailPageProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const t = useTranslations("VerifyEmail");

  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = searchParams.get("token");

    if (!token) {
      setStatus("error");
      setMessage(t("missingToken"));
      return;
    }

    const handleVerification = async () => {
      try {
        await verifyEmail(token);
        setStatus("success");
        setMessage(t("successMessage"));
        toast({
          title: t("successTitle"),
          description: t("successDescription"),
        });
      } catch (error) {
        console.error(t("verificationErrorLog"), error);
        setStatus("error");
        setMessage(t("errorMessage"));
        toast({
          title: t("errorTitle"),
          description: t("errorDescription"),
          variant: "destructive",
        });
      }
    };

    handleVerification();
  }, [searchParams, toast, t]);

  const getIcon = () => {
    switch (status) {
      case "loading":
        return (
          <div className="mx-auto h-16 w-16 animate-spin rounded-full border-black border-b-2" />
        );
      case "success":
        return <CheckCircle className="mx-auto h-16 w-16 text-green-600" />;
      case "error":
        return <XCircle className="mx-auto h-16 w-16 text-red-600" />;
    }
  };

  const getTitle = () => {
    switch (status) {
      case "loading":
        return t("loadingTitle");
      case "success":
        return t("successTitle");
      case "error":
        return t("errorTitle");
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => router.push(settingsPath)}
            className="p-2 hover:bg-gray-100"
            style={{ borderRadius: "16px" }}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="changa-one font-bold text-gray-900" style={{ fontSize: "56px" }}>
              {t("pageTitle")}
            </h1>
          </div>
        </div>

        <Card className="bg-transparent">
          <CardContent className="p-8">
            <div className="space-y-6 text-center">
              {getIcon()}

              <h2 className="font-semibold text-2xl text-gray-900">{getTitle()}</h2>

              <p className="text-gray-600 text-lg">{message}</p>

              {status !== "loading" && (
                <div className="flex flex-col justify-center gap-4 pt-6 sm:flex-row">
                  <Button onClick={() => router.push(accountInfoPath)} variant="yellowBlack">
                    {t("backToSettings")}
                  </Button>

                  {status === "error" && (
                    <Button onClick={() => router.push(accountInfoPath)} variant="tertiary">
                      {t("retry")}
                    </Button>
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
