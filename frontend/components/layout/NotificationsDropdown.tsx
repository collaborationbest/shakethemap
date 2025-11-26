"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  formatNotificationTime,
  getMyNotifications,
  getNotificationIcon,
  getNotificationTypeLabel,
  markNotificationAsRead,
  type Notification,
} from "@/lib/api/notifications";
import { Button } from "../ui/button";

interface NotificationsDropdownProps {
  onClose: () => void;
}

export function NotificationsDropdown({ onClose }: NotificationsDropdownProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [notifications, setNotifications] = useState<Notification[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        onClose();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getMyNotifications();
        setNotifications(data);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Erreur lors du chargement des notifications");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const onNotificationClick = async (notification: Notification) => {
    if (!notification.read) {
      try {
        await markNotificationAsRead(notification.id);
        setNotifications((prev) =>
          prev ? prev.map((n) => (n.id === notification.id ? { ...n, read: true } : n)) : prev,
        );
      } catch (_e) {
        // ignore
      }
    }

    if (notification.link) {
      window.location.href = notification.link;
    }
  };

  return (
    <div
      ref={containerRef}
      className="absolute right-0 z-50 mt-2 w-80 rounded-xl border border-gray-200 bg-white shadow-lg"
      style={{ overflow: "hidden" }}
    >
      <div className="border-gray-100 border-b px-4 py-3">
        <div className="font-medium text-gray-900 text-sm">Notifications</div>
      </div>
      {loading ? (
        <div className="p-4 text-gray-600 text-sm">Chargement...</div>
      ) : error ? (
        <div className="p-4 text-red-600 text-sm">{error}</div>
      ) : !notifications || notifications.length === 0 ? (
        <div className="p-6 text-center text-gray-600 text-sm">Aucune notification</div>
      ) : (
        <ScrollArea className="max-h-80">
          <ul className="p-2">
            {notifications.slice(0, 10).map((n) => (
              <li
                key={n.id}
                onClick={() => onNotificationClick(n)}
                className={`flex cursor-pointer items-start gap-3 rounded-lg p-3 hover:bg-gray-50 ${
                  n.read ? "bg-white" : "bg-gray-50"
                }`}
                style={{ border: n.read ? "1px solid #EFEFEF" : "1px solid #000000" }}
              >
                <img src={getNotificationIcon(n.type)} alt="Icon" className="mt-1 h-4 w-4" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-medium text-sm ${n.read ? "text-gray-700" : "text-gray-900"}`}
                    >
                      {n.title}
                    </span>
                    <span className="text-gray-500 text-xs">
                      {getNotificationTypeLabel(n.type)}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-gray-600 text-sm">{n.text}</p>
                  <div className="mt-1 text-gray-400 text-xs">
                    {formatNotificationTime(n.createdAt)}
                  </div>
                </div>
                {!n.read && <div className="mt-1 h-2 w-2 rounded-full bg-blue-500"></div>}
              </li>
            ))}
          </ul>
        </ScrollArea>
      )}
      <div className="border-gray-100 border-t px-4 py-2 text-right">
        <Button className="text-gray-700 text-sm hover:text-gray-900" onClick={onClose}>
          Fermer
        </Button>
      </div>
    </div>
  );
}
