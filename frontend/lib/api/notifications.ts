import { apiFetch } from "./http";

export enum NotificationType {
  NEW_OFFER = "new_offer",
  NEW_MESSAGE = "new_message",
}

export interface Notification {
  id: string;
  title: string;
  text: string;
  type: NotificationType;
  link?: string;
  read: boolean;
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    email: string;
  };
}

export interface CreateNotificationDto {
  title: string;
  text: string;
  type: NotificationType;
  link?: string;
  userId: string;
}

// Récupérer toutes les notifications de l'utilisateur connecté
export async function getMyNotifications(): Promise<Notification[]> {
  const { data } = await apiFetch<Notification[]>("/notifications");

  return data;
}

// Récupérer une notification spécifique
// (unused) getNotification removed — no frontend call sites found.

// Récupérer le nombre de notifications non lues
// (unused) getUnreadNotificationsCount removed — no frontend call sites found.

// Récupérer les notifications d'un utilisateur spécifique (admin ou propre utilisateur)
// (unused) getNotificationsByUser removed — no frontend call sites found.

// (unused) createNotification removed — no frontend call sites found.

// Marquer une notification comme lue
export async function markNotificationAsRead(id: string): Promise<Notification> {
  const { data } = await apiFetch<Notification>(`/notifications/${id}/mark-read`, {
    method: "PATCH",
  });

  return data;
}

// (unused) markAllNotificationsAsRead removed — no frontend call sites found.
// (unused) deleteNotification removed — no frontend call sites found.

// Utilitaires
export function getNotificationTypeLabel(type: NotificationType): string {
  switch (type) {
    case NotificationType.NEW_OFFER:
      return "Nouvelle offre";
    case NotificationType.NEW_MESSAGE:
      return "Nouveau message";
    default:
      return "Notification";
  }
}

export function getNotificationIcon(type: NotificationType): string {
  switch (type) {
    case NotificationType.NEW_OFFER:
      return "/icon-offer-map.svg";
    case NotificationType.NEW_MESSAGE:
      return "/icon-chat.svg";
    default:
      return "/logo.svg";
  }
}

export function formatNotificationTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

  if (diffInHours < 1) {
    return "À l'instant";
  } else if (diffInHours < 24) {
    return `Il y a ${diffInHours}h`;
  } else {
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays === 1) {
      return "Hier";
    } else if (diffInDays < 7) {
      return `Il y a ${diffInDays} jours`;
    } else {
      return date.toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
        year: "2-digit",
      });
    }
  }
}
