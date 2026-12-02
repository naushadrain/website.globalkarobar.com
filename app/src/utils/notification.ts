"use client";

import { FIREBASE_CONFIG } from "../constant/constant";
import { getToken, onMessage } from "firebase/messaging";
import { decodeToken } from "./decodeToken.utils";
import { saveFcmToken } from "../../server-action/fcmtoken";
import { privateRequest } from "../../server-action/request";
import { initMessaging } from "./firebase";

export interface AppNotification {
  _id: string;
  title: string;
  body: string;
  date: string;
  isRead: boolean;
  updatedAt?: string;
}

const listeners: ((n: AppNotification) => void)[] = [];

export const subscribeToNotifications = (
  cb: (n: AppNotification) => void
): (() => void) => {
  listeners.push(cb);
  return () => {
    const index = listeners.indexOf(cb);
    if (index !== -1) {
      listeners.splice(index, 1);
    }
  };
};

// ✅ Request permission + token
export const requestNotificationPermission = async () => {
  if (typeof window === "undefined") return;

  const permission = await Notification.requestPermission();
  if (permission !== "granted") return;

  const messaging = await initMessaging();
  if (!messaging) return;

  await getToken(messaging, {
    vapidKey: FIREBASE_CONFIG.vapidKey,
  });
};

// ✅ Listen for foreground messages
export const listenToForegroundMessages = async () => {
  if (typeof window === "undefined") return;

  const messaging = await initMessaging();
  if (!messaging) return;

  onMessage(messaging, (payload) => {
    const notification: AppNotification = {
      _id: payload.data?.id || crypto.randomUUID(),
      title: payload.notification?.title || "New notification",
      body: payload.notification?.body || "",
      date: new Date().toISOString(),
      isRead: false,
    };

    listeners.forEach((cb) => cb(notification));
  });
};

// ✅ Get + store token
export const getAndStoreFcmToken = async () => {
  try {
    if (typeof window === "undefined") return;

    const permission = await Notification.requestPermission();
    if (permission !== "granted") return;

    const messaging = await initMessaging();
    if (!messaging) return;

    const token = await getToken(messaging, {
      vapidKey: FIREBASE_CONFIG.vapidKey,
    });

    const user = decodeToken(
      localStorage.getItem("customer_token") || ""
    );

    if (token) {
      console.log("FCM Token:", token);
      await saveFcmToken(token, user?.id || "");
    }
  } catch (err) {
    console.error("FCM error", err);
  }
};

export const fetchNotifications = async () => {
  const res = await privateRequest.get("/notification");
  return res?.data?.data || [];
};

export const markAsReadApi = async (notificationId: string) => {
  return privateRequest.patch(`/notification/${notificationId}`, {
    isRead: true,
  });
};

export const markAllAsReadApi = async (ids: string[]) => {
  return privateRequest.patch("/bulkread", { ids });
};

export const deleteNotificationApi = async (
  notificationId: string
) => {
  return privateRequest.delete(`/notification`, {
    data: { id: [notificationId] },
  });
};

export const deleteAllNotificationsApi = async (
  notificationIds: string[]
) => {
  return privateRequest.delete(`/notification`, {
    data: { id: notificationIds },
  });
};