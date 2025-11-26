/** biome-ignore-all lint/a11y/useButtonType: <explanation> */
"use client";

import { Bell, Briefcase, FileText, LogOut, MessageCircle, Settings, User } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { HamburgerIconSVG } from "@/assets/icons/hamburger";
import { ProfileIconSVG } from "@/assets/icons/profile";
import { MessageNotificationIcon, NotificationIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useProfile } from "@/features/profile/hooks/useProfile";
import { useRecruiter } from "@/features/recruiter/hooks/useRecruiter";
import { NotificationsDropdown } from "./NotificationsDropdown";

interface HeaderProps {
  variant?: "not-connected" | "employee" | "pro";
}

export function Header({ variant }: HeaderProps) {
  const router = useRouter();
  const { user, logout } = useAuth();
  const navbarRef = useRef<HTMLElement>(null);
  const t = useTranslations("header");
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // get user from context
  const { profile } = useProfile();
  const { recruiter } = useRecruiter();
  useEffect(() => {
    if (navbarRef?.current) {
      const height = navbarRef?.current?.offsetHeight;
      document.documentElement.style.setProperty("--navbar-height", `${height}px`);
    } else {
      document.documentElement.style.setProperty("--navbar-height", `64px`);
    }
  }, []);

  // Auto-detect variant based on user if not provided
  const getVariant = () => {
    if (variant) return variant;
    if (!user) return "not-connected";
    if (user.role === "employee") return "employee";
    if (user.role === "pro") return "pro";
    return "not-connected";
  };

  const currentVariant = getVariant();

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  // Not Connected Header
  if (currentVariant === "not-connected") {
    return (
      <nav className="sticky top-0 z-50 border-gray-200 border-b bg-white" ref={navbarRef}>
        <div className="mx-auto max-w-7xl pl-4 sm:px-6">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <div className="flex-shrink-0">
              <div onClick={() => router.push("/")} className="transition-opacity hover:opacity-80">
                <Image
                  src="/logo.svg"
                  alt="SHAKE THE MAP"
                  width={64}
                  height={64}
                  className="h-16 w-auto"
                />
              </div>
            </div>

            {/* Navigation */}
            <div className="hidden items-center space-x-1 md:flex">
              {[
                { label: t("home"), href: "/" },
                { label: t("enterprise"), href: "/register/pro" },
                { label: t("about"), href: "/" },
                { label: t("faq"), href: "/" },
              ].map((item) => (
                <Button
                  key={`${item.href}-${item.label}`}
                  variant="ghost"
                  onClick={() => router.push(item.href)}
                  className="px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                  style={{ borderRadius: "12px" }}
                >
                  <span
                    style={{
                      fontFamily: "Barlow",
                      fontWeight: 500,
                      fontSize: "16px",
                      lineHeight: "100%",
                      letterSpacing: "1%",
                    }}
                  >
                    {item.label}
                  </span>
                </Button>
              ))}
            </div>

            {/* Right side */}
            <div className="flex items-center">
              {/* Desktop actions */}
              <div className="hidden items-center space-x-6 md:flex">
                <Button
                  onClick={() => router.push("/map")}
                  variant="outline"
                  className="rounded-[12px] border-[#1C7C74] bg-[#F7F5EE] px-5 text-[#0A021D] shadow-sm hover:shadow-md"
                >
                  <span className="font-medium">{t("view-offers")}</span>
                </Button>
                <button
                  onClick={() => router.push("/register/employee")}
                  className="flex items-center gap-2 text-[#0A021D]"
                >
                  <ProfileIconSVG className="h-6 w-6" />
                  <span className="font-medium">{t("login")}</span>
                </button>
              </div>

              {/* Mobile hamburger */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    aria-label={t("open-menu")}
                    className="flex h-[80px] w-[80px] items-center justify-center border-[#ECECEC] border-l bg-[#F5F3EE] text-[#0A021D] md:hidden"
                  >
                    <HamburgerIconSVG className="h-4 w-6" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end">
                  <DropdownMenuItem>
                    <Button
                      onClick={() => router.push("/map")}
                      variant="outline"
                      className="w-full rounded-[12px] border-[#1C7C74] bg-[#F7F5EE] px-5 text-[#0A021D] shadow-sm hover:shadow-md"
                    >
                      <span className="font-medium">{t("view-offers")}</span>
                    </Button>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="py-2"
                    onClick={() => router.push("/register/employee")}
                  >
                    <ProfileIconSVG className="mr-2 h-4 w-4" />
                    <span className="font-medium">{t("login")}</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  // Pro Header
  if (currentVariant === "pro") {
    return (
      <nav className="sticky top-0 z-50 border-gray-200 border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <div className="flex-shrink-0">
              <div onClick={() => router.push("/")} className="transition-opacity hover:opacity-80">
                <Image
                  src="/logo.svg"
                  alt="SHAKE THE MAP"
                  width={64}
                  height={64}
                  className="h-16 w-auto"
                />
              </div>
            </div>

            {/* Navigation */}
            <div className="hidden items-center space-x-1 md:flex">
              {[
                { label: t("dashboard"), href: "/r/dashboard" },
                { label: t("my-offers"), href: "/r/offers" },
              ].map((item) => (
                <Button
                  key={`${item.href}-${item.label}`}
                  variant="ghost"
                  onClick={() => router.push(item.href)}
                  className="px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                  style={{ borderRadius: "12px" }}
                >
                  <span
                    style={{
                      fontFamily: "Barlow",
                      fontWeight: 500,
                      fontSize: "16px",
                      lineHeight: "100%",
                      letterSpacing: "1%",
                    }}
                  >
                    {item.label}
                  </span>
                </Button>
              ))}

              <Button
                onClick={() => router.push("/r/candidates")}
                className="px-4 py-2 text-black hover:opacity-80"
                style={{ borderRadius: "12px", backgroundColor: "#FFED00" }}
              >
                <span
                  style={{
                    fontFamily: "Barlow",
                    fontWeight: 500,
                    fontSize: "16px",
                    lineHeight: "100%",
                    letterSpacing: "1%",
                  }}
                >
                  {t("view-candidates-nearby")}
                </span>
              </Button>
            </div>

            {/* Right side */}
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                onClick={() => router.push("/r/chat")}
                className="p-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                style={{ borderRadius: "12px" }}
              >
                <MessageNotificationIcon width={24} height={24} />
              </Button>

              <div className="relative">
                <Button
                  variant="ghost"
                  onClick={() => setIsNotificationsOpen((v) => !v)}
                  className="p-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                  style={{ borderRadius: "12px" }}
                >
                  <NotificationIcon newNotifications={false} width={24} height={24} />
                </Button>
                {isNotificationsOpen && (
                  <NotificationsDropdown onClose={() => setIsNotificationsOpen(false)} />
                )}
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="flex items-center gap-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                    style={{ borderRadius: "12px" }}
                  >
                    <div className="flex items-center gap-2">
                      <Image
                        src="/icon-profile-default-navbar.svg"
                        alt="Profile"
                        width={32}
                        height={32}
                        className="rounded-full"
                      />
                      <div className="hidden flex-col items-start gap-1 md:flex">
                        {profile ? (
                          <>
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-4 w-16" />
                          </>
                        ) : (
                          <span
                            style={{
                              fontFamily: "Barlow",
                              fontWeight: 500,
                              fontSize: "16px",
                              lineHeight: "100%",
                              letterSpacing: "1%",
                            }}
                          >
                            {recruiter?.companyName || "nope"}
                          </span>
                        )}
                      </div>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64">
                  <DropdownMenuLabel>Mes accès</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => router.push("/r/offers")}>
                    <Briefcase className="mr-2 h-4 w-4" />
                    <span>{t("my-offers")}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/r/chat")}>
                    <MessageCircle className="mr-2 h-4 w-4" />
                    <span>{t("my-messages")}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/r/settings")}>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>{t("my-settings")}</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="text-red-600 focus:text-red-600"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>{t("logout")}</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  // Employee Header
  if (currentVariant === "employee") {
    return (
      <nav className="sticky top-0 z-50 border-gray-200 border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <div className="flex-shrink-0">
              <div onClick={() => router.push("/")} className="transition-opacity hover:opacity-80">
                <Image
                  src="/logo.svg"
                  alt="SHAKETHEMAP"
                  width={64}
                  height={64}
                  className="h-16 w-auto"
                />
              </div>
            </div>

            {/* Navigation */}
            <div className="hidden items-center space-x-1 md:flex">
              {[
                { label: t("dashboard"), href: "/r/dashboard" },
                { label: t("my-candidate-profile"), href: "/profile" },
                { label: t("my-applications"), href: "/applications" },
              ].map((item) => (
                <Button
                  key={`${item.href}-${item.label}`}
                  variant="ghost"
                  onClick={() => router.push(item.href)}
                  className="px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                  style={{ borderRadius: "12px" }}
                >
                  <span
                    style={{
                      fontFamily: "Barlow",
                      fontWeight: 500,
                      fontSize: "16px",
                      lineHeight: "100%",
                      letterSpacing: "1%",
                    }}
                  >
                    {item.label}
                  </span>
                </Button>
              ))}

              <Button
                onClick={() => router.push("/map")}
                className="px-4 py-2 text-black hover:opacity-80"
                style={{ borderRadius: "12px", backgroundColor: "#FFED00" }}
              >
                <span
                  style={{
                    fontFamily: "Barlow",
                    fontWeight: 500,
                    fontSize: "16px",
                    lineHeight: "100%",
                    letterSpacing: "1%",
                  }}
                >
                  {t("view-offers")}
                </span>
              </Button>
            </div>

            {/* Right side */}
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                onClick={() => router.push("/chat")}
                className="p-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                style={{ borderRadius: "12px" }}
              >
                <MessageNotificationIcon width={24} height={24} />
              </Button>

              <div className="relative">
                <Button
                  variant="ghost"
                  onClick={() => setIsNotificationsOpen((v) => !v)}
                  className="p-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                  style={{ borderRadius: "12px" }}
                >
                  <NotificationIcon newNotifications={true} width={24} height={24} />
                </Button>
                {isNotificationsOpen && (
                  <NotificationsDropdown onClose={() => setIsNotificationsOpen(false)} />
                )}
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="flex items-center gap-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                    style={{ borderRadius: "12px" }}
                  >
                    <Image
                      src={
                        profile?.picture
                          ? `${
                              process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
                            }${profile.picture}`
                          : "/icon-profile-default-navbar.svg"
                      }
                      alt="Profile"
                      width={32}
                      height={32}
                      className="h-8 w-8 rounded-full object-cover"
                    />
                    {!profile ? (
                      <Skeleton className="h-4 w-24" />
                    ) : (
                      <span
                        style={{
                          fontFamily: "Barlow",
                          fontWeight: 500,
                          fontSize: "16px",
                          lineHeight: "100%",
                          letterSpacing: "1%",
                        }}
                      >
                        {profile?.firstName || ""} {profile?.lastName || ""}
                      </span>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64">
                  <DropdownMenuLabel>Mes accès</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => router.push("/profile")}>
                    <User className="mr-2 h-4 w-4" />
                    <span>{t("my-candidate-profile")}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/applications")}>
                    <FileText className="mr-2 h-4 w-4" />
                    <span>{t("my-applications")}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/search-criteria")}>
                    <Bell className="mr-2 h-4 w-4" />
                    <span>{t("my-criteria")}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/chat")}>
                    <MessageCircle className="mr-2 h-4 w-4" />
                    <span>{t("my-messages")}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/settings")}>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>{t("my-settings")}</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="text-red-600 focus:text-red-600"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>{t("logout")}</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return null;
}
