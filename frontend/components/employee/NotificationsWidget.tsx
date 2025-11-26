"use client";

import { ArrowRight, Bell } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  formatNotificationTime,
  getMyNotifications,
  getNotificationIcon,
  getNotificationTypeLabel,
  markNotificationAsRead,
  type Notification,
} from "@/lib/api/notifications";

export function NotificationsWidget() {
  const [notifications, setNotifications] = useState<Notification[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const t = useTranslations("ClientDashboard");

  useEffect(() => {
    async function fetchNotifications() {
      try {
        const data = await getMyNotifications();
        setNotifications(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Erreur lors du chargement des notifications",
        );
      } finally {
        setLoading(false);
      }
    }

    fetchNotifications();
  }, []);

  const handleNotificationClick = async (notification: Notification) => {
    // Marquer comme lue si pas encore lu
    if (!notification.read) {
      try {
        await markNotificationAsRead(notification.id);
        setNotifications((prev) =>
          prev ? prev.map((n) => (n.id === notification.id ? { ...n, read: true } : n)) : prev,
        );
      } catch (err) {
        console.error("Erreur lors du marquage de la notification:", err);
      }
    }

    // Rediriger vers le lien si disponible
    if (notification.link) {
      window.location.href = notification.link;
    }
  };

  return (
    <Card className="h-[400px]">
      <CardHeader className="px-6 pt-4 pb-4">
        <CardTitle className="flex items-center justify-between font-semibold text-xl">
          <div className="flex items-center gap-2">{t("notifications.title")}</div>
          <span className="basic-link flex items-center gap-1">
            {t("notifications.view_all")}
            <ArrowRight className="h-4 w-4" />
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="px-0">
        <ScrollArea className="h-[300px] px-6">
          {loading ? (
            <div className="flex h-[200px] items-center justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-gray-900 border-b-2"></div>
            </div>
          ) : error ? (
            <div className="flex h-[200px] items-center justify-center text-center">
              <div>
                <p className="mb-2 text-red-600">{t("notifications.error_title")}</p>
                <p className="text-gray-600 text-sm">{error}</p>
              </div>
            </div>
          ) : !notifications || notifications.length === 0 ? (
            <div className="flex h-[200px] items-center justify-center text-center">
              <div>
                <Bell className="mx-auto mb-3 h-12 w-12 text-gray-400" />
                <p className="mb-1 text-gray-600">{t("notifications.empty_title")}</p>
                <p className="text-gray-500 text-sm">{t("notifications.empty_desc")}</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {notifications?.slice(0, 4).map((notification) => (
                <div
                  key={notification.id}
                  onClick={() => handleNotificationClick(notification)}
                  className={`cursor-pointer p-3 transition-all duration-200 hover:bg-gray-50 ${
                    notification.read ? "bg-white" : "bg-gray-50"
                  } min-h-[100px]`}
                  style={{
                    borderRadius: "16px",
                    border: notification.read ? "1px solid #EFEFEF" : "1px solid #000000",
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <img
                          src={getNotificationIcon(notification.type)}
                          alt="Notification icon"
                          className="h-4 w-4"
                        />
                        <h4
                          className={`font-medium text-sm ${
                            notification.read ? "text-gray-700" : "text-gray-900"
                          }`}
                        >
                          {notification.title}
                        </h4>
                        <Badge variant="secondary" className="text-xs">
                          {getNotificationTypeLabel(notification.type)}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex h-full flex-col items-end justify-between gap-2">
                      <div className="whitespace-nowrap text-gray-500 text-xs">
                        {formatNotificationTime(notification.createdAt)}
                      </div>
                      {!notification.read && (
                        <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                      )}
                    </div>
                  </div>
                  <p className="mt-2 line-clamp-2 text-gray-600 text-sm">{notification.text}</p>
                  {notification.link && (
                    <div className="mt-2 text-right">
                      <div className="cursor-pointer text-black text-sm underline hover:no-underline">
                        {notification.type === "new_message"
                          ? t("notifications.read_message")
                          : t("notifications.see_more")}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
