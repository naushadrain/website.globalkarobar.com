"use client"

import { useEffect, useState } from "react";
import DashboardLayout from "../DashboardLayout"
import { IOrder } from "@/app/src/types/global.types";
import { privateRequest } from "@/app/server-action/request";
import Image from "next/image";
import { ChevronDown, Star, X } from "lucide-react";

export const ToReview = () => {
    const [orders, setOrders] = useState<IOrder[] | null>(null);
    const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    // Review modal state
    const [reviewModal, setReviewModal] = useState<{ open: boolean; order: IOrder | null }>({
        open: false,
        order: null,
    });
    const [hoveredStar, setHoveredStar] = useState(0);
    const [reviewerRating, setReviewerRating] = useState(0);
    const [comment, setComment] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [reviewedOrders, setReviewedOrders] = useState<Set<string>>(new Set());

    useEffect(() => {
        const loadData = async () => {
            try {
                const res = await privateRequest.get(`prdtoreview`);
                const data: IOrder[] = res?.data?.data || [];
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
                    <h1 className="text-3xl font-bold mb-6">To Review</h1>
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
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

    const formatCurrency = (amount: number) => {
        return `Rs. ${amount.toFixed(2)}`;
    };

    const toggleExpand = (id: string) => {
        setExpandedOrder(expandedOrder === id ? null : id);
    };

    const openReviewModal = (order: IOrder) => {
        setReviewModal({ open: true, order });
        setHoveredStar(0);
        setReviewerRating(0);
        setComment("");
        setSubmitSuccess(false);
    };

    const closeReviewModal = () => {
        setReviewModal({ open: false, order: null });
        setHoveredStar(0);
        setReviewerRating(0);
        setComment("");
        setSubmitSuccess(false);
    };

    const handleSubmitReview = async () => {
        if (!reviewModal.order || reviewerRating === 0) return;

        setSubmitting(true);
        try {
            await privateRequest.post(`review`, {
                product: reviewModal.order.product._id,
                reviewerRating,
                comment,
            });
            setSubmitSuccess(true);
            setReviewedOrders((prev) => new Set(prev).add(reviewModal.order!._id));
            setTimeout(() => {
                closeReviewModal();
            }, 1500);
        } catch (err) {
            console.error("Failed to submit review", err);
        } finally {
            setSubmitting(false);
        }
    };

    const StarRating = ({
        rating,
        hovered,
        onHover,
        onClick,
        size = "w-8 h-8",
    }: {
        rating: number;
        hovered: number;
        onHover: (v: number) => void;
        onClick: (v: number) => void;
        size?: string;
    }) => (
        <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => {
                const filled = star <= (hovered || rating);
                return (
                    <button
                        key={star}
                        type="button"
                        onMouseEnter={() => onHover(star)}
                        onMouseLeave={() => onHover(0)}
                        onClick={() => onClick(star)}
                        className="transition-transform hover:scale-110 focus:outline-none"
                        aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                    >
                        <Star
                            className={`${size} transition-colors duration-150 ${
                                filled
                                    ? "fill-amber-400 text-amber-400"
                                    : "fill-gray-200 text-gray-200"
                            }`}
                        />
                    </button>
                );
            })}
        </div>
    );

    const ratingLabels: Record<number, string> = {
        1: "Poor",
        2: "Fair",
        3: "Good",
        4: "Very Good",
        5: "Excellent",
    };

    return (
        <DashboardLayout>
            {!orders || orders?.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-8 text-center">
                    <svg
                        className="mx-auto h-24 w-24 text-gray-400 mb-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                        />
                    </svg>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No orders yet</h3>
                    <p className="text-gray-600">
                        Your order history will appear here once you make your first purchase.
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders?.map((order:any) => {
                        const isOpen = expandedOrder === order?._id;
                        console.log(order, "hello")
                        const total = order?.quantity * order?.mrpRate;
                        const isReviewed = reviewedOrders.has(order._id);

                        return (
                            <div
                                key={order?._id}
                                className="bg-white rounded-lg shadow hover:shadow-md transition-shadow"
                            >
                                {/* ===== Order Header ===== */}
                                <div
                                    className="p-4 flex flex-col md:flex-row md:items-center md:justify-between cursor-pointer"
                                    onClick={() => toggleExpand(order?._id)}
                                >
                                    <div className="flex items-center gap-4">
                                        <Image
                                            src={order?.product?.images?.[0]?.image || "/placeholder.png"}
                                            alt={order?.product?.productName}
                                            width={80}
                                            height={80}
                                            className="rounded-lg border object-cover"
                                        />
                                        <div>
                                            <h3 className="font-semibold text-lg">
                                                {order?.product?.productName}
                                            </h3>
                                            
                                            <p className="text-sm text-gray-500">
                                                by {order?.organization?.organizationName}
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                Ordered on {formatDate(order?.product?.createdAt as string)}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 md:mt-0 flex flex-wrap gap-3 items-center">
                                        <span className="text-lg text-gray-600 font-semibold">
                                            {formatCurrency(total)} 
                                        </span>
                                        <ChevronDown
                                            className={`w-5 h-5 transition-transform duration-200 ${
                                                isOpen ? "rotate-180" : ""
                                            }`}
                                        />
                                    </div>
                                </div>

                                {/* ===== Expanded Details ===== */}
                                {isOpen && (
                                    <div className="flex flex-col gap-4">
                                        <div className="border-t px-6 py-4 bg-gray-50 grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {/* Left */}
                                           

                                            {/* Review Button */}
                                            <div className="md:col-span-2 flex justify-end pt-2">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        openReviewModal(order);
                                                    }}
                                                    disabled={isReviewed}
                                                    className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                                                        isReviewed
                                                            ? "bg-green-50 text-green-600 border border-green-200 cursor-default"
                                                            : "bg-amber-400 hover:bg-amber-500 text-white shadow-sm hover:shadow-md active:scale-95"
                                                    }`}
                                                >
                                                    <Star
                                                        className={`w-4 h-4 ${
                                                            isReviewed ? "fill-green-500 text-green-500" : "fill-white text-white"
                                                        }`}
                                                    />
                                                    {isReviewed ? "Review Submitted" : "Write a Review"}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}

            {/* ===== Review Modal ===== */}
            {reviewModal.open && reviewModal.order && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    style={{ backgroundColor: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)" }}
                    onClick={closeReviewModal}
                >
                    <div
                        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close */}
                        <button
                            onClick={closeReviewModal}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {submitSuccess ? (
                            <div className="flex flex-col items-center justify-center py-8 gap-3">
                                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                                    <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-800">Review Submitted!</h3>
                                <p className="text-gray-500 text-sm text-center">Thank you for your feedback.</p>
                            </div>
                        ) : (
                            <>
                                {/* Product Info */}
                                <div className="flex items-center gap-3 mb-5">
                                    <Image
                                        src={reviewModal.order.product?.images?.[0]?.image || "/placeholder.png"}
                                        alt={reviewModal.order.product?.productName}
                                        width={56}
                                        height={56}
                                        className="rounded-lg border object-cover"
                                    />
                                    <div>
                                        <h2 className="font-semibold text-gray-900 text-base leading-tight">
                                            {reviewModal.order.product?.productName}
                                        </h2>
                                        <p className="text-xs text-gray-400 mt-0.5">
                                            Sold by {reviewModal.order.organization?.organizationName}
                                        </p>
                                    </div>
                                </div>

                                {/* Star Rating */}
                                <div className="mb-5">
                                    <p className="text-sm font-medium text-gray-700 mb-2">Your Rating</p>
                                    <div className="flex items-center gap-3">
                                        <StarRating
                                            rating={reviewerRating}
                                            hovered={hoveredStar}
                                            onHover={setHoveredStar}
                                            onClick={setReviewerRating}
                                        />
                                        {(hoveredStar || reviewerRating) ? (
                                            <span className="text-sm font-medium text-amber-500">
                                                {ratingLabels[hoveredStar || reviewerRating]}
                                            </span>
                                        ) : (
                                            <span className="text-sm text-gray-400">Select a rating</span>
                                        )}
                                    </div>
                                </div>

                                {/* Comment */}
                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Your Review <span className="text-gray-400 font-normal">(optional)</span>
                                    </label>
                                    <textarea
                                        value={comment}
                                        onChange={(e) => setComment(e.target.value)}
                                        rows={4}
                                        placeholder="Share your experience with this product..."
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent resize-none transition"
                                    />
                                </div>

                                {/* Actions */}
                                <div className="flex gap-3">
                                    <button
                                        onClick={closeReviewModal}
                                        className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleSubmitReview}
                                        disabled={reviewerRating === 0 || submitting}
                                        className="flex-1 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 disabled:bg-gray-200 disabled:text-gray-400 text-white text-sm font-medium transition-all duration-200 active:scale-95 disabled:cursor-not-allowed"
                                    >
                                        {submitting ? (
                                            <span className="flex items-center justify-center gap-2">
                                                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                                </svg>
                                                Submitting...
                                            </span>
                                        ) : (
                                            "Submit Review"
                                        )}
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </DashboardLayout>
    );
};