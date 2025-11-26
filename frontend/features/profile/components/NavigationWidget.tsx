"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface NavigationItem {
  id: number;
  title: string;
  href: string;
}

export function NavigationWidget() {
  const router = useRouter();
  const t = useTranslations("ClientDashboard");

  const navigationItems: NavigationItem[] = [
    {
      id: 1,
      title: t("navigation.profile"),
      href: "/profile",
    },
    {
      id: 2,
      title: t("navigation.search_criteria"),
      href: "/search-criteria",
    },
    {
      id: 3,
      title: t("navigation.messages"),
      href: "/chat",
    },
    {
      id: 4,
      title: t("navigation.settings"),
      href: "/settings",
    },
  ];

  const handleNavigation = (href: string) => {
    router.push(href);
  };

  return (
    <Card>
      <CardHeader className="px-6 pt-4 pb-4">
        <CardTitle className="flex items-center justify-between font-semibold text-xl">
          {t("navigation.title")}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-0">
        {navigationItems.map((item) => (
          <Button
            key={item.id}
            variant="ghost"
            className="group flex h-auto w-full items-center justify-between px-4 py-2 transition-all duration-200 hover:bg-gray-50"
            onClick={() => handleNavigation(item.href)}
          >
            <div className="flex flex-1 items-center gap-3 text-left">
              <div className="flex-1">
                <h4 className="my-0 font-medium text-gray-900 text-sm">{item.title}</h4>
              </div>
            </div>
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
