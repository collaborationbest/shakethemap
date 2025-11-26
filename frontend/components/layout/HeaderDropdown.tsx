"use client";

import {
  Bell,
  Briefcase,
  Building2,
  CreditCard,
  FileText,
  LogOut,
  MessageCircle,
  Settings,
  User,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";

interface HeaderDropdownProps {
  userType: "employee" | "pro";
  onClose: () => void;
  onLogout: () => void;
}

export function HeaderDropdown({ userType, onClose, onLogout }: HeaderDropdownProps) {
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const t = useTranslations("header");

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  const handleNavigation = (href: string) => {
    router.push(href);
    onClose();
  };

  // Menu items based on user type
  const getMenuItems = () => {
    if (userType === "employee") {
      return [
        {
          label: t("my-candidate-profile"),
          href: "/profile",
          icon: <User className="h-4 w-4" />,
        },
        {
          label: t("my-applications"),
          href: "/applications",
          icon: <FileText className="h-4 w-4" />,
        },
        {
          label: t("my-criteria"),
          href: "/search-criteria",
          icon: <Bell className="h-4 w-4" />,
        },
        {
          label: t("my-messages"),
          href: "/chat",
          icon: <MessageCircle className="h-4 w-4" />,
        },
        {
          label: t("my-settings"),
          href: "/settings",
          icon: <Settings className="h-4 w-4" />,
        },
      ];
    } else {
      return [
        {
          label: t("my-company-profile"),
          href: "/r/settings",
          icon: <Building2 className="h-4 w-4" />,
        },
        {
          label: t("my-offers"),
          href: "/r/offers",
          icon: <Briefcase className="h-4 w-4" />,
        },
        {
          label: t("my-credits"),
          href: "/r/credits",
          icon: <CreditCard className="h-4 w-4" />,
        },
        {
          label: t("my-messages"),
          href: "/r/chat",
          icon: <MessageCircle className="h-4 w-4" />,
        },
        {
          label: t("my-settings"),
          href: "/r/settings",
          icon: <Settings className="h-4 w-4" />,
        },
      ];
    }
  };

  const menuItems = getMenuItems();

  return (
    <div
      ref={dropdownRef}
      className="absolute top-full right-0 z-50 mt-2 w-64 rounded-lg border border-gray-200 bg-white shadow-lg"
    >
      <div className="py-2">
        <div className="border-gray-100 border-b px-4 py-2">
          <h3 className="font-medium text-gray-900 text-sm">Mes accès</h3>
        </div>

        <div className="py-1">
          {menuItems.map((item) => (
            <Button
              key={item.href}
              variant="ghost"
              onClick={() => handleNavigation(item.href)}
              className="w-full justify-start px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
              style={{ borderRadius: "0" }}
            >
              <div className="flex items-center gap-3">
                {item.icon}
                <span
                  style={{
                    fontFamily: "Barlow",
                    fontWeight: 500,
                    fontSize: "14px",
                    lineHeight: "100%",
                    letterSpacing: "1%",
                  }}
                >
                  {item.label}
                </span>
              </div>
            </Button>
          ))}
        </div>

        <div className="border-gray-100 border-t py-1">
          <Button
            variant="ghost"
            onClick={onLogout}
            className="w-full justify-start px-4 py-2 text-red-600 hover:bg-red-50 hover:text-red-700"
            style={{ borderRadius: "0" }}
          >
            <div className="flex items-center gap-3">
              <LogOut className="h-4 w-4" />
              <span
                style={{
                  fontFamily: "Barlow",
                  fontWeight: 500,
                  fontSize: "14px",
                  lineHeight: "100%",
                  letterSpacing: "1%",
                }}
              >
                {t("logout")}
              </span>
            </div>
          </Button>
        </div>
      </div>
    </div>
  );
}
