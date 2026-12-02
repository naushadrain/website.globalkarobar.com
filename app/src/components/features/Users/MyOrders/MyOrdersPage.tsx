"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "../DashboardLayout";
import { IOrder } from "../../../../types/global.types";
import { privateRequest } from "../../../../../server-action/request";
import Image from "next/image";
import Swal from "sweetalert2";


const LIMIT = 10;

export default function MyOrdersPage() {
    const [orders, setOrders] = useState<IOrder[] | null>(null);
    const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [cancelLoading, setCancelLoading] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<OrderStatus | "ALL">("ALL");

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalCount, setTotalCount] = useState(0);

    const fetchOrders = async (page: number) => {
        setLoading(true);
        try {
            const res = await privateRequest.get(`myorder?page=${page}&limit=${LIMIT}`);
            const data: IOrder[] = res?.data?.data?.data|| [];
            const total: number = res?.data?.data?.pagination?.total || 0; // adjust key to match your API response
            setOrders(data);
            setTotalCount(total);
            setTotalPages(Math.max(1, Math.ceil(total / LIMIT)));
        } catch (err) {
            console.error("Failed to load orders", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders(currentPage);
    }, [currentPage]);

    // Reset to page 1 when tab changes
    useEffect(() => {
        setCurrentPage(1);
    }, [activeTab]);

    const handlePageChange = (page: number) => {
        if (page < 1 || page > totalPages) return;
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const toggleExpand = (id: string) => {
        setExpandedOrder(expandedOrder === id ? null : id);
    };

    const getDeliveryStatusColor = (status: string) => {
        switch (status) {
            case "DELIVERED":
                return "bg-blue-100 text-blue-800";
            case "SHIPPED":
                return "bg-purple-100 text-purple-800";
            case "PENDING":
                return "bg-orange-100 text-orange-800";
            case "CANCELLED":
                return "bg-red-100 text-red-800";
            default:
                return "bg-gray-100 text-gray-800";
        }
    };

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

    const CancelOrder = async (orderId: string) => {
        const { value: remarks } = await Swal.fire({
            title: "Cancel this order?",
            input: "textarea",
            inputLabel: "Reason for cancellation",
            inputPlaceholder: "Enter your reason...",
            inputAttributes: { "aria-label": "Enter your reason" },
            showCancelButton: true,
            confirmButtonText: "Yes, cancel it",
            cancelButtonText: "No",
            confirmButtonColor: "#ef4444",
            inputValidator: (value) => {
                if (!value) return "Cancellation reason is required";
            },
        });

        if (!remarks) return;

        try {
            setCancelLoading(orderId);
            await privateRequest.patch(`order/${orderId}`, {
                deliveryStatus: "CANCELLED",
                remarks,
            });
            setOrders((prev) =>
                prev?.map((order) =>
                    order._id === orderId
                        ? { ...order, deliveryStatus: "CANCELLED" }
                        : order
                ) || null
            );
            Swal.fire("Cancelled!", "Your order has been cancelled.", "success");
        } catch (error) {
            console.error("Cancel failed", error);
            Swal.fire("Error", "Unable to cancel this order", "error");
        } finally {
            setCancelLoading(null);
        }
    };

    const filteredOrders =
        orders?.filter((order) => {
            if (activeTab === "ALL") return true;
            return order.deliveryStatus === activeTab;
        }) || [];

    const getStatusCount = (status: OrderStatus | "ALL") => {
        if (!orders) return 0;
        if (status === "ALL") return orders.length;
        return orders.filter((order) => order.deliveryStatus === status).length;
    };

    const tabs: Array<{ label: string; value: OrderStatus | "ALL" }> = [
        { label: "All Orders", value: "ALL" },
        { label: "Pending", value: "PENDING" },
        { label: "Shipped", value: "SHIPPED" },
        { label: "Delivered", value: "DELIVERED" },
        { label: "Cancelled", value: "CANCELLED" },
    ];

    // Generate page numbers to display (with ellipsis logic)
    const getPageNumbers = () => {
        const pages: (number | "...")[] = [];
        if (totalPages <= 7) {
            for (let i = 1; i <= totalPages; i++) pages.push(i);
        } else {
            pages.push(1);
            if (currentPage > 3) pages.push("...");
            const start = Math.max(2, currentPage - 1);
            const end = Math.min(totalPages - 1, currentPage + 1);
            for (let i = start; i <= end; i++) pages.push(i);
            if (currentPage < totalPages - 2) pages.push("...");
            pages.push(totalPages);
        }
        return pages;
    };

    if (loading) {
        return (
            <DashboardLayout>
                <div className="px-4 py-6">
                    <h1 className="text-3xl font-bold mb-6">My Orders</h1>
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
                    </div>
                </div>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>
            <div className="px-4 py-6 max-w-6xl mx-auto">
                {/* Tabs */}
                <div className="mb-6 border-b border-gray-200">
                    <nav className="flex flex-wrap gap-2 -mb-px">
                        {tabs.map((tab) => (
                            <button
                                key={tab.value}
                                onClick={() => setActiveTab(tab.value)}
                                className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                                    activeTab === tab.value
                                        ? "border-blue-500 text-blue-600"
                                        : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                                }`}
                            >
                                {tab.label}
                              
                            </button>
                        ))}
                    </nav>
                </div>

                {!orders || orders.length === 0 ? (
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
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                            No orders yet
                        </h3>
                        <p className="text-gray-600">
                            Your order history will appear here once you make your first purchase.
                        </p>
                    </div>
                ) : filteredOrders.length === 0 ? (
                    <div className="bg-white rounded-lg shadow p-8 text-center">
                        <svg
                            className="mx-auto h-16 w-16 text-gray-400 mb-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                            />
                        </svg>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                            No {activeTab.toLowerCase()} orders
                        </h3>
                        <p className="text-gray-600">
                            You don&apos;t have any orders with this status.
                        </p>
                    </div>
                ) : (
                    <>
                        {/* Results summary */}
                        <p className="text-sm text-gray-500 mb-4">
                            Showing{" "}
                            <span className="font-medium text-gray-700">
                                {(currentPage - 1) * LIMIT + 1}–
                                {Math.min(currentPage * LIMIT, totalCount)}
                            </span>{" "}
                            of{" "}
                            <span className="font-medium text-gray-700">{totalCount}</span>{" "}
                            orders
                        </p>

                        <div className="space-y-4">
                            {filteredOrders.map((order) => {
                                const isOpen = expandedOrder === order._id;
                                const total = order.quantity * order.mrpRate;

                                return (
                                    <div
                                        key={order._id}
                                        className="bg-white rounded-lg shadow hover:shadow-md transition-shadow"
                                    >
                                        {/* Order Header */}
                                        <div
                                            className="p-4 flex flex-col md:flex-row md:items-center md:justify-between cursor-pointer"
                                            onClick={() => toggleExpand(order._id)}
                                        >
                                            <div className="flex items-center gap-4">
                                                <Image
                                                    src={order.product?.images?.[0]?.image || "/placeholder.png"}
                                                    alt={order.product?.productName}
                                                    width={80}
                                                    height={80}
                                                    className="rounded-lg border object-cover"
                                                />
                                                <div>
                                                    <h3 className="font-semibold text-lg">
                                                        {order.product?.productName}
                                                    </h3>
                                                    <p className="text-sm text-gray-500">
                                                        Sold by {order.organization?.organizationName}
                                                    </p>
                                                    <p className="text-sm text-gray-500">
                                                        Ordered on {formatDate(order?.createdAt)}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="mt-4 md:mt-0 flex flex-wrap gap-3 items-center">
                                                <span
                                                    className={`px-3 py-1 rounded-full text-sm font-medium ${getDeliveryStatusColor(
                                                        order.deliveryStatus
                                                    )}`}
                                                >
                                                    {order.deliveryStatus}
                                                </span>
                                                {order.deliveryStatus === "PENDING" && (
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            CancelOrder(order._id);
                                                        }}
                                                        disabled={cancelLoading === order._id}
                                                        className={`px-3 py-1 text-sm rounded text-white ${
                                                            cancelLoading === order._id
                                                                ? "bg-gray-400 cursor-not-allowed"
                                                                : "bg-red-500 hover:bg-red-600"
                                                        }`}
                                                    >
                                                        {cancelLoading === order._id
                                                            ? "Cancelling..."
                                                            : "Cancel Order"}
                                                    </button>
                                                )}
                                                <span className="text-lg text-gray-600 font-semibold">
                                                    {formatCurrency(total)}
                                                </span>
                                                <svg
                                                    className={`w-5 h-5 transition-transform ${
                                                        isOpen ? "rotate-180" : ""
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
                                        </div>

                                        {/* Expanded Details */}
                                        {isOpen && (
                                            <div className="flex flex-col gap-4">
                                                <div className="border-t px-6 py-4 bg-gray-50 grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    <div className="space-y-2 text-sm">
                                                        <h4 className="font-semibold text-gray-800">
                                                            Product Details
                                                        </h4>
                                                        <p>
                                                            <span className="text-gray-500">Size:</span>{" "}
                                                            {order.size}
                                                        </p>
                                                        <p>
                                                            <span className="text-gray-500">Color:</span>{" "}
                                                            {order.color}
                                                        </p>
                                                        <p>
                                                            <span className="text-gray-500">Quantity:</span>{" "}
                                                            {order.quantity}
                                                        </p>
                                                        <p>
                                                            <span className="text-gray-500">Unit Price:</span>{" "}
                                                            {formatCurrency(order.mrpRate)}
                                                        </p>
                                                    </div>

                                                    <div className="space-y-2 text-sm">
                                                        <h4 className="font-semibold text-gray-800">
                                                            Shipping & Seller
                                                        </h4>
                                                        <p>
                                                            <span className="text-gray-500">Seller:</span>{" "}
                                                            {order.organization?.organizationName}
                                                        </p>
                                                        <p>
                                                            <span className="text-gray-500">Contact:</span>{" "}
                                                            {order.organization?.contactNo}
                                                        </p>
                                                        <p>
                                                            <span className="text-gray-500">Address:</span>{" "}
                                                            {order.user?.commonInfo?.contactInfo?.shippingAddress?.address},{" "}
                                                            {order.user?.commonInfo?.contactInfo?.shippingAddress?.city},{" "}
                                                            {order.user?.commonInfo?.contactInfo?.shippingAddress?.state} -{" "}
                                                            {order.user?.commonInfo?.contactInfo?.shippingAddress?.zip}
                                                        </p>
                                                    </div>

                                                    <div className="md:col-span-2 border-t pt-4 mt-2 text-sm space-y-2 text-gray-600">
                                                        <div className="flex justify-between">
                                                            <span>Subtotal</span>
                                                            <span>{formatCurrency(total)}</span>
                                                        </div>
                                                        <div className="flex justify-between font-semibold text-lg">
                                                            <span>Total</span>
                                                            <span>{formatCurrency(total)}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <OrderTracking status={order.deliveryStatus as any} />
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        {/* ===== Pagination ===== */}
                        {totalPages > 1 && (
                            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                                {/* Page info */}
                                <p className="text-sm text-gray-500">
                                    Page{" "}
                                    <span className="font-medium text-gray-700">{currentPage}</span>{" "}
                                    of{" "}
                                    <span className="font-medium text-gray-700">{totalPages}</span>
                                </p>

                                {/* Page buttons */}
                                <nav className="flex items-center gap-1" aria-label="Pagination">
                                    {/* Prev */}
                                    <button
                                        onClick={() => handlePageChange(currentPage - 1)}
                                        disabled={currentPage === 1}
                                        className="p-2 rounded-md border border-gray-300 text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                                        aria-label="Previous page"
                                    >
                                        <svg
                                            className="w-4 h-4"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M15 19l-7-7 7-7"
                                            />
                                        </svg>
                                    </button>

                                    {/* Page numbers */}
                                    {getPageNumbers().map((page, idx) =>
                                        page === "..." ? (
                                            <span
                                                key={`ellipsis-${idx}`}
                                                className="px-3 py-2 text-sm text-gray-400 select-none"
                                            >
                                                …
                                            </span>
                                        ) : (
                                            <button
                                                key={page}
                                                onClick={() => handlePageChange(page as number)}
                                                className={`min-w-[2.25rem] h-9 px-3 rounded-md text-sm font-medium border transition-colors ${
                                                    currentPage === page
                                                        ? "bg-blue-500 border-blue-500 text-white"
                                                        : "border-gray-300 text-gray-700 hover:bg-gray-50"
                                                }`}
                                                aria-current={currentPage === page ? "page" : undefined}
                                            >
                                                {page}
                                            </button>
                                        )
                                    )}

                                    {/* Next */}
                                    <button
                                        onClick={() => handlePageChange(currentPage + 1)}
                                        disabled={currentPage === totalPages}
                                        className="p-2 rounded-md border border-gray-300 text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                                        aria-label="Next page"
                                    >
                                        <svg
                                            className="w-4 h-4"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M9 5l7 7-7 7"
                                            />
                                        </svg>
                                    </button>
                                </nav>
                            </div>
                        )}
                    </>
                )}
            </div>
        </DashboardLayout>
    );
}

export function OrderTracking({ status }: { status: OrderStatus }) {
    const getCurrentStep = () => {
        switch (status) {
            case "PENDING":
                return 1;
            case "SHIPPED":
                return 2;
            case "DELIVERED":
                return 3;
            default:
                return -1;
        }
    };
    const currentStepIndex = getCurrentStep();
    const isCancelled = status === "CANCELLED";

    return (
        <div className="w-full pb-2">
            <div className="flex items-center justify-between relative">
                {steps.map((step, index) => {
                    const isCompleted = index <= currentStepIndex;
                    const isLast = index === steps.length - 1;

                    return (
                        <div key={index} className="flex-1 flex flex-col items-center relative">

                            {/* Line */}
                            {!isLast && (
                                <div
                                    className={`absolute top-5 left-1/2 w-full h-1 
                  ${isCompleted ? "bg-green-500" : "bg-gray-300"}`}
                                />
                            )}

                            {/* Circle */}
                            <div
                                className={`z-10 w-8 h-8 flex items-center justify-center rounded-full border 
                ${isCancelled
                                        ? "bg-red-500 border-red-500 text-white"
                                        : isCompleted
                                            ? "bg-green-500 border-green-500 text-white"
                                            : "bg-white border-gray-300 text-gray-400"
                                    }`}
                            >
                                {isCompleted && !isCancelled ? "✓" : ""}
                            </div>

                            {/* Label */}
                            <p
                                className={`mt-2 text-sm font-medium text-center
                ${isCancelled
                                        ? "text-red-600"
                                        : isCompleted
                                            ? "text-green-600"
                                            : "text-gray-500"
                                    }`}
                            >
                                {step.label}
                            </p>
                            <p className="mt-1 text-[12px] text-gray-500">{step.value}</p>
                        </div>
                    );
                })}
            </div>

            {isCancelled && (
                <div className="text-center mt-4 text-red-600 font-semibold">
                    Order Cancelled
                </div>
            )}
        </div>
    );
}

type OrderStatus = "PENDING" | "SHIPPED" | "DELIVERED" | "CANCELLED";

const steps = [
    { label: "Order Placed", value: "Your order has been successfully placed" },
    { label: "Order Confirmed", value: "Your order has been confirmed" },
    { label: "Shipped", value: "Your order is on the way" },
    { label: "Delivered", value: "Your order has been delivered" },
];
