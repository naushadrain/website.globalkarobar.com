"use client"

import { privateRequest } from "@/app/server-action/request";
import { IOrder } from "@/app/src/types/global.types";
import Image from "next/image";
import { useEffect, useState } from "react";
import DashboardLayout from "../DashboardLayout";

const StarRating = ({ rating }: { rating: number }) => {
    return (
        <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <svg
                    key={star}
                    className={`w-4 h-4 ${
                        star <= rating
                            ? "text-amber-400 fill-amber-400"
                            : star - 0.5 <= rating
                            ? "text-amber-400 fill-amber-200"
                            : "text-gray-300 fill-gray-100"
                    }`}
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                    />
                </svg>
            ))}
            <span className="ml-1 text-sm font-medium text-gray-600">
                {rating?.toFixed(1)}
            </span>
        </div>
    );
};



const CommentBlock = ({ comment }: { comment: string }) => {
    const [expanded, setExpanded] = useState(false);
    const TRUNCATE_LENGTH = 120;
    const isLong = comment?.length > TRUNCATE_LENGTH;

    if (!comment) return null;

    return (
        <div className="mt-3 bg-gray-50 border border-gray-100 rounded-xl p-3">
            <div className="flex items-start gap-2">
                <svg
                    className="w-4 h-4 text-gray-400 mt-0.5 shrink-0"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
                </svg>
                <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-700 leading-relaxed">
                        {isLong && !expanded
                            ? `${comment.slice(0, TRUNCATE_LENGTH)}...`
                            : comment}
                    </p>
                    {isLong && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setExpanded(!expanded);
                            }}
                            className="mt-1 text-xs font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
                        >
                            {expanded ? "Show less ↑" : "Read more ↓"}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export const MyReview = () => {
    const [orders, setOrders] = useState<IOrder[] | null>(null);
    const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const res = await privateRequest.get(`myreview`);
                const data: IOrder[] = res?.data?.data?.data || [];
                setOrders(data);
            } catch (err) {
                console.error("Failed to load orders", err);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    if (loading) {
        return (
            <DashboardLayout>
                <div className="px-4 py-6">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">My Reviews</h1>
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div
                                key={i}
                                className="bg-white rounded-xl border border-gray-100 p-4 animate-pulse"
                            >
                                <div className="flex gap-4">
                                    <div className="w-20 h-20 bg-gray-200 rounded-lg shrink-0" />
                                    <div className="flex-1 space-y-2">
                                        <div className="h-4 bg-gray-200 rounded w-3/5" />
                                        <div className="h-3 bg-gray-100 rounded w-2/5" />
                                        <div className="h-3 bg-gray-100 rounded w-1/4" />
                                        <div className="h-3 bg-gray-100 rounded w-24 mt-2" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </DashboardLayout>
        );
    }

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    const toggleExpand = (id: string) => {
        setExpandedOrder(expandedOrder === id ? null : id);
    };

    return (
        <DashboardLayout>
            <div className="px-4 py-6">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-2xl font-bold text-gray-900">My Reviews</h1>
                    {orders && orders.length > 0 && (
                        <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                            {orders.length} review{orders.length !== 1 ? "s" : ""}
                        </span>
                    )}
                </div>

                {!orders || orders.length === 0 ? (
                    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center">
                        <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg
                                className="w-8 h-8 text-amber-400"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={1.5}
                                    d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                                />
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">No reviews yet</h3>
                        <p className="text-sm text-gray-500">
                            Your submitted reviews will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {orders.map((order) => {
                            const isExpanded = expandedOrder === order._id;
                            return (
                                <div
                                    key={order._id}
                                    className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200 transition-all duration-200"
                                >
                                    {/* Card Header */}
                                    <div
                                        className="p-4 cursor-pointer"
                                        onClick={() => toggleExpand(order._id)}
                                    >
                                        <div className="flex gap-4">
                                            {/* Product Image */}
                                            <div className="shrink-0">
                                                <Image
                                                    src={
                                                        order?.product?.images?.[0]?.image ||
                                                        "/placeholder.png"
                                                    }
                                                    alt={order?.product?.productName}
                                                    width={80}
                                                    height={80}
                                                    className="rounded-lg border border-gray-100 object-cover w-20 h-20"
                                                />
                                            </div>

                                            {/* Product Info */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-start justify-between gap-2 flex-wrap">
                                                    <h3 className="font-semibold text-gray-900 text-base leading-snug truncate">
                                                        {order?.product?.productName}
                                                    </h3>
                                                    <svg
                                                        className={`w-4 h-4 text-gray-400 shrink-0 transition-transform duration-200 ${
                                                            isExpanded ? "rotate-180" : ""
                                                        }`}
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                        stroke="currentColor"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth={2}
                                                            d="M19 9l-7 7-7-7"
                                                        />
                                                    </svg>
                                                </div>

                                                <p className="text-xs text-gray-400 mt-0.5">
                                                    {order?.organization?.organizationName} ·{" "}
                                                    {formatDate(order?.createdAt)}
                                                </p>

                                                {/* Stars + Badge */}
                                                <div className="flex items-center gap-2 mt-2 flex-wrap">
                                                    <StarRating rating={order?.reviewerRating || 0} />
                                                </div>

                                                {/* Comment preview (collapsed) */}
                                                {!isExpanded && order?.comment && (
                                                    <p className="text-md text-gray-500 mt-2 line-clamp-1 ">
                                                        &quot;{order.comment}&quot;
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        {/* Full comment (expanded) */}
                                        {isExpanded && <CommentBlock comment={order?.comment} />}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};