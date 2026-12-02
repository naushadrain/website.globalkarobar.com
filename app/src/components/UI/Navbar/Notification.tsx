"use client";

import {
    AppNotification,
    deleteAllNotificationsApi,
    deleteNotificationApi,
    fetchNotifications,
    listenToForegroundMessages,
    markAllAsReadApi,
    markAsReadApi,
    requestNotificationPermission,
    subscribeToNotifications,
} from "@/app/src/utils/notification";
import { X } from "lucide-react";
import { useEffect, useState } from "react";

interface NotificationPanelProps {
    open: boolean;
    onClose: () => void;
    onUnreadCountChange?: (count: number) => void;
}

export default function NotificationPanel({
    open,
    onClose,
    onUnreadCountChange,
}: NotificationPanelProps) {
    const [notifications, setNotifications] = useState<AppNotification[]>([]);
    const [, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    const unreadCount = notifications?.filter((n) => !n.isRead).length;

    // Notify parent whenever unread count changes
    useEffect(() => {
        onUnreadCountChange?.(unreadCount);
    }, [unreadCount, onUnreadCountChange]);

    const loadNotifications = async (pageNo = 1) => {
        if (loading || !hasMore) return;
        // Notifications need a logged-in user
        if (!localStorage.getItem("customer_token")) return;

        setLoading(true);
        try {
            const data = await fetchNotifications();
            const list = data?.notifications || [];

            setNotifications((prev) =>
                pageNo === 1 ? list : [...prev, ...list]
            );
            setHasMore(pageNo < (data?.pagination?.pages ?? 1));
        } catch (error) {
            console.warn("Failed to load notifications:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (localStorage.getItem("customer_token")) {
            requestNotificationPermission().catch(() => {});
            listenToForegroundMessages().catch(() => {});
        }
        loadNotifications(1);

        // Live Firebase listener — deduplicate by _id
        const unsubscribe = subscribeToNotifications((n) => {
            setNotifications((prev) => {
                if (prev.find((p) => p._id === n._id)) return prev;
                return [n, ...prev];
            });
        });
        return () => {
            unsubscribe();
        };
    }, []);

    const handleNotificationClick = async (notificationId: string) => {
        try {
            await markAsReadApi(notificationId);
            setNotifications((prev) =>
                prev.map((n) =>
                    n._id === notificationId ? { ...n, isRead: true } : n
                )
            );
        } catch (error) {
            console.error("Failed to mark as read", error);
        }
    };

    const handleMarkAllAsRead = async () => {
        try {
            const unreadIds = notifications?.filter((n) => !n.isRead).map((n) => n._id);
            if (unreadIds.length === 0) return;

            await markAllAsReadApi(unreadIds);
            setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
        } catch (err) {
            console.error("Failed to mark all as read", err);
        }
    };

    const handleDeleteNotification = async (id: string) => {
        try {
            await deleteNotificationApi(id);
            setNotifications((prev) => prev.filter((n) => n._id !== id));
        } catch (err) {
            console.error("Failed to delete notification", err);
        }
    };

    const handleDeleteAllNotifications = async () => {
        try {
            const ids = notifications?.map((n) => n._id);
            if (ids.length === 0) return;

            await deleteAllNotificationsApi(ids);
            setNotifications([]);
        } catch (err) {
            console.error("Failed to delete all notifications", err);
        }
    };

    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const el = e.currentTarget;
        if (el.scrollTop + el.clientHeight >= el.scrollHeight - 50) {
            if (hasMore && !loading) {
                setPage((p) => {
                    const next = p + 1;
                    loadNotifications(next);
                    return next;
                });
            }
        }
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/30 z-50 flex justify-end">
            <div className="bg-white w-[400px] h-full shadow-xl p-4 flex flex-col">
                {/* Header */}
                <div className="flex justify-between items-center border-b border-gray-300 pb-3">
                    <h2 className="font-semibold text-gray-600 text-lg">Notifications</h2>
                    <div className="flex gap-3 items-center">
                        <button
                            className="cursor-pointer text-orange-600 disabled:text-orange-300 text-sm"
                            disabled={unreadCount === 0}
                            onClick={handleMarkAllAsRead}
                        >
                            Mark all as read
                        </button>

                        <button
                            className="cursor-pointer text-red-600 text-sm"
                            onClick={handleDeleteAllNotifications}
                        >
                            Clear all
                        </button>

                        <button className="cursor-pointer" onClick={onClose} aria-label="Close notifications">
                            <X className="text-gray-600" />
                        </button>
                    </div>
                </div>

                {/* List */}
                <div
                    className="flex-1 overflow-y-auto mt-4 space-y-3"
                    onScroll={handleScroll}
                >
                    {notifications?.length === 0 && !loading && (
                        <p className="text-center text-sm text-gray-400 py-6">
                            No notifications yet
                        </p>
                    )}

                    {notifications?.map((n:any) => (
                        <div
                            key={n._id}
                            className={`p-3 rounded-lg border border-gray-300 transition ${n.isRead ? "bg-gray-50" : "bg-orange-50 border-orange-200"
                                }`}
                        >
                            <div className="flex justify-between items-start">
                                <div
                                    onClick={() => handleNotificationClick(n._id)}
                                    className="flex-1 cursor-pointer"
                                >
                                    <p className="font-semibold">{n.title}</p>
                                    <p className="text-sm text-gray-600">{n.body}</p>
                                    <p className="text-xs text-gray-400 mt-1">{new Date(n.updatedAt).toLocaleString()}</p>
                                </div>

                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleDeleteNotification(n._id);
                                    }}
                                    className="cursor-pointer text-red-500 text-xs hover:text-red-700 ml-2"
                                    aria-label="Delete notification"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>
                    ))}

                    {loading && (
                        <p className="text-center text-sm text-gray-400 py-3">
                            Loading more…
                        </p>
                    )}

                    {!hasMore && notifications?.length > 0 && (
                        <p className="text-center text-xs text-gray-400 py-3">
                            No more notifications
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}