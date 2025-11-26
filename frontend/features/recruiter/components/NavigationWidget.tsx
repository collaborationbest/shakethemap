"use client";

import { Briefcase, MessageCircle, Settings } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface NavigationItem {
  id: number;
  title: string;
  icon: React.ReactNode;
  href: string;
  count?: number;
}

export function NavigationWidget() {
  const router = useRouter();
  const t = useTranslations("RecruiterDashboard.navigation");

  const navigationItems: NavigationItem[] = [
    {
      id: 1,
      title: t("messages"),
      icon: <MessageCircle className="h-5 w-5" />,
      href: "/r/chat",
      count: 3,
    },
    {
      id: 2,
      title: t("offers"),
      icon: <Briefcase className="h-5 w-5" />,
      href: "/r/offers",
      count: 4,
    },
    {
      id: 3,
      title: t("settings"),
      icon: <Settings className="h-5 w-5" />,
      href: "/r/settings",
    },
  ];

  const handleNavigation = (href: string) => {
    router.push(href);
  };

  return (
    <Card>
      <CardHeader className="px-6 pt-4 pb-4">
        <CardTitle className="flex items-center justify-between font-semibold text-xl">
          {t("title")}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-0">
        {navigationItems.map((item) => (
          <Button
            key={item.id}
            variant="ghost"
            className="group flex h-auto w-full items-center justify-between px-4 py-2"
            onClick={() => handleNavigation(item.href)}
          >
            <div className="flex flex-1 items-center gap-3 text-left">
              <div className="flex-1">
                <h4 className="my-0 font-medium text-sm">{item.title}</h4>
              </div>
            </div>
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
