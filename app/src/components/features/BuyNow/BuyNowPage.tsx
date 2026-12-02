"use client";

import { useCart } from "@/app/src/context/CartContext";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { privateRequest } from "../../../../server-action/request";

import { FETCHER } from "@/app/server-action/api";
import { IProduct } from "@/app/src/types/global.types";
import { Download, Edit3, MapPin, Phone, Upload } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { LoadingCart } from "../checkout/CartLoading";

export default function BuyNowPage() {
    const { id, quantity: quantityParam } = useParams<any>();
    const searchParams = useSearchParams();
    const selectedSize = searchParams.get("size") || undefined;
    const selectedColor = searchParams.get("color") || undefined;
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [paymentScreen, setPaymentScreen] = useState(false);
    const [bank, setBank] = useState<any>(null);
    const [paymentQRBase64, setPaymentQRBase64] = useState<string | null>(null);
    const [userData, setUserData] = useState<any>(null);
    const [product, setProduct] = useState<IProduct | null>(null);

    const navigate = useRouter()
    const { refreshCart } = useCart();



    const loadUserData = async () => {
        try {
            const res = await privateRequest.get("profile");
            setUserData(res?.data?.data);
        } catch {
            toast.error("Failed to load user data");
        }
    };

    useEffect(() => {
        const loadProduct = async () => {
            try {
                setLoading(true);
                const resp: any = await FETCHER(`product/${id}`);
                // API returns { data: { result, reviewList } }
                setProduct(resp?.data?.result ?? null);
            } catch (error) {
                console.error("Product fetch failed:", error);
                toast.error("Failed to load product");
            } finally {
                setLoading(false);
            }
        };

        // Load bank separately so a bank error doesn't block the product
        const loadBank = async () => {
            try {
                const bankRes = await privateRequest.get("bank");
                setBank(bankRes?.data?.data?.banks);
            } catch {
                toast.error("Failed to load payment details");
            }
        };

        loadUserData();
        loadProduct();
        loadBank();
    }, [id]);


    if (loading) return <LoadingCart />;
    if (!product) {
        return (
            <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-gray-600">
                <p>Product not found</p>
                <Link href="/" className="text-sm font-medium text-orange-600 hover:text-orange-700">
                    Continue shopping
                </Link>
            </div>
        );
    }

    const quantity = Math.max(
        Number(quantityParam) || Number(product.minimumOrderQuantity) || 1,
        1
    );
    // Same price rule as the product page and cart
    const unitPrice = Number(
        product.offer ? product.priceAfterOffer ?? product.mrpRate : product.mrpRate
    ) || 0;
    const total = unitPrice * quantity;
    const deliveryFee = 0;
    const finalTotal = total + deliveryFee;

    // Prefer the image of the selected color
    const productImage =
        product.images?.find((img) => img.code === selectedColor)?.image ||
        product.images?.[0]?.image;



    const activeBank = bank
        ? bank.find((item: any) => item.isActive === true)
        : null;

    const handleCheckout = async () => {
        if (!paymentQRBase64) return toast.error("Please upload payment screenshot");
        if (isSubmitting) return;
        try {
            setIsSubmitting(true);
            const payload = {
                date: new Date().toLocaleString(),
                transactionImage: paymentQRBase64,
                productList: [
                    {
                        product: product._id,
                        size: selectedSize ?? product.size,
                        color: selectedColor ?? product.color,
                        mrpRate: unitPrice,
                        quantity,
                        totalAmount: total,
                    },
                ],
            };
            const res = await privateRequest.post("transactions", payload);
            toast.success("Order placed successfully!");
            navigate.push(`/order-success/${res?.data?.data?.predefinedBillNo}`);
            refreshCart();
        } catch (error: any) {
            toast.error(error?.response?.data?.message || "Checkout failed");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDownloadQR = async () => {
        try {
            if (!activeBank?.bankQR) return;

            // Fetch through our API route to avoid CORS on the storage host
            const params = new URLSearchParams({
              url: activeBank.bankQR,
              name: activeBank.bankName ?? "QR",
            });
            const response = await fetch(`/api/download-qr?${params}`);
            if (!response.ok) throw new Error("Download failed");
            const blob = await response.blob();

            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = `${activeBank.bankName}-QR.png`;

            document.body.appendChild(link);
            link.click();
            link.remove();

            window.URL.revokeObjectURL(url);
        } catch {
            toast.error("Failed to download QR");
        }
    };

    const handleUploadQR = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();

        reader.onloadend = () => {
            setPaymentQRBase64(reader.result as string);
        };

        reader.readAsDataURL(file);
    };

    const shipping = userData?.commonInfo?.contactInfo?.shippingAddress;
    const fullName = userData?.commonInfo?.personalInfo?.fullName;


    const handleProceedToPayment = () => {
        if (Number(product.stockCount) < quantity) {
            toast.error("Not enough stock for this quantity");
            return;
        }
        setPaymentScreen(true);
    };

    return (
        <div className="min-h-screen bg-gray-50 max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
            {paymentScreen ? (
                <div className="flex flex-col gap-4 sm:gap-6 lg:col-span-5">
                    <div className="rounded-lg bg-white shadow-sm">
                        <div className="  bg-gray-50 px-4 py-3">
                            <h2 className="text-md font-semibold text-gray-900">Payment Details</h2>
                        </div>

                        <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-3">
                            {/* QR Code Display */}
                            <div className="flex min-w-0 flex-col items-center justify-center gap-3 rounded-lg border border-gray-200 bg-white p-4">
                                <div className="relative aspect-square w-full max-w-60 overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
                                    {activeBank?.bankQR ? (
                                        <img
                                            src={activeBank.bankQR}
                                            alt={activeBank.bankName}
                                            className="h-full w-full rounded-lg object-contain p-2"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-xs text-gray-400">
                                            No QR Available
                                        </div>
                                    )}
                                </div>

                                <button
                                    onClick={handleDownloadQR}
                                    className="flex cursor-pointer items-center gap-2 rounded-md bg-orange-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-orange-700 active:scale-95"
                                >
                                    <Download size={14} />
                                    Download QR
                                </button>

                                <dl className="order-first w-full space-y-1.5 rounded-md bg-gray-50 p-3 text-xs sm:order-none">
                                    <div className="flex justify-between gap-3">
                                        <dt className="shrink-0 text-gray-500">A/C Holder Name:</dt>
                                        <dd className="break-all text-right font-medium text-gray-900">
                                            {activeBank?.accountHolderName || "-"}
                                        </dd>
                                    </div>
                                    <div className="flex justify-between gap-3">
                                        <dt className="shrink-0 text-gray-500">Account Number:</dt>
                                        <dd className="break-all text-right font-medium text-gray-900">
                                            {activeBank?.accountNumber || "-"}
                                        </dd>
                                    </div>
                                    <div className="flex justify-between gap-3">
                                        <dt className="shrink-0 text-gray-500">Bank Name:</dt>
                                        <dd className="break-all text-right font-medium text-gray-900">
                                            {activeBank?.bankName || "-"}
                                        </dd>
                                    </div>
                                    <div className="flex justify-between gap-3">
                                        <dt className="shrink-0 text-gray-500">Bank Branch:</dt>
                                        <dd className="break-all text-right font-medium text-gray-900">
                                            {activeBank?.bankBranch || "-"}
                                        </dd>
                                    </div>
                                </dl>
                            </div>

                            {/* Upload Payment Proof */}
                            <div className="flex min-w-0 flex-col gap-3 rounded-lg border border-gray-200 bg-white p-4">
                                <h3 className="text-xs font-semibold text-gray-800">
                                    Upload Payment Proof
                                </h3>

                                <label className="group relative flex h-48 w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-lg border-2 border-dashed border-gray-300 transition hover:border-orange-400 hover:bg-orange-50">
                                    {paymentQRBase64 ? (
                                        <>
                                            <img
                                                src={paymentQRBase64}
                                                alt="Uploaded Payment"
                                                className="h-full w-full object-contain p-2"
                                            />
                                            <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-xs font-medium text-white opacity-0 transition group-hover:opacity-100">
                                                Click to Change
                                            </span>
                                        </>
                                    ) : (
                                        <>
                                            <Upload size={24} className="text-gray-400" />
                                            <span className="mt-2 text-xs font-medium text-gray-600">
                                                Click to Upload
                                            </span>
                                            <span className="mt-1 text-xs text-gray-400">
                                                PNG, JPG, JPEG
                                            </span>
                                        </>
                                    )}
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleUploadQR}
                                        className="hidden"
                                    />
                                </label>
                            </div>

                            <div className="min-w-0 overflow-hidden rounded-lg border border-gray-200 bg-white">
                                <div className="border-b border-gray-200 bg-gray-50 px-4 py-3">
                                    <h2 className="text-sm font-semibold text-gray-900">Order Summary</h2>
                                </div>

                                <div className="space-y-4 px-4 py-5">
                                    <div className="flex items-center justify-between text-sm text-gray-600">
                                        <span>Items Total ({quantity} {quantity === 1 ? "Item" : "Items"})</span>
                                        <span>Rs. {total.toLocaleString()}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm text-gray-600">
                                        <span>Delivery Fee</span>
                                        <span>Rs. {deliveryFee.toLocaleString()}</span>
                                    </div>
                                    <div className="flex items-center justify-between border-t border-gray-200 pt-4 text-base font-bold text-gray-900 sm:text-lg">
                                        <span>Total Amount</span>
                                        <span>Rs. {finalTotal.toLocaleString()}</span>
                                    </div>
                                    <span className="text-xs flex text-gray-500 justify-end">All taxes included</span>
                                    <button
                                        onClick={handleCheckout}
                                        disabled={isSubmitting}
                                        className="w-full cursor-pointer rounded-lg bg-orange-500 py-3 font-semibold text-white shadow-md transition hover:bg-orange-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {isSubmitting ? "Placing Order..." : "Confirm Order"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="flex flex-col">
                    {/* Header */}
                    <div className="border-b border-gray-200 bg-white px-4 py-3 sm:px-6 sm:py-4">
                        <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">Checkout</h1>
                    </div>

                    {/* Main Content */}
                    <div className="p-4 sm:p-6">
                        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
                            <div className="flex flex-col rounded-lg bg-white shadow-sm lg:col-span-8">
                                <div className="border-b border-gray-200 bg-gray-50 px-4 py-3">
                                    <h2 className="text-sm font-semibold text-gray-900">
                                        Order Item
                                    </h2>
                                </div>

                                <div className=" rounded-lg border border-gray-200 bg-white shadow-sm lg:block">
                                    <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50 px-4 py-3">
                                        <h2 className="text-sm font-semibold text-gray-900">
                                            Shipping Address
                                        </h2>
                                        <Link
                                            href="/my-profile"
                                            className="flex items-center gap-1 text-xs font-medium text-orange-600 transition hover:text-orange-700"
                                        >
                                            <Edit3 size={12} />
                                            Edit
                                        </Link>
                                    </div>

                                    <div className="space-y-3 px-4 py-4">
                                        <div className="flex items-center gap-3">
                                            <h3 className="text-sm font-semibold text-gray-900">{fullName}</h3>
                                            <div className="flex items-center gap-1 text-xs text-gray-600">
                                                <Phone size={12} className="text-gray-400" />
                                                {userData?.phone}
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-2">
                                            <span className="inline-flex rounded-full bg-orange-500 px-2 py-0.5 text-xs font-semibold uppercase text-white">
                                                Home
                                            </span>
                                            <div className="flex flex-1 items-start gap-2 text-xs text-gray-700">
                                                <MapPin size={14} className="mt-0.5 shrink-0 text-gray-400" />
                                                <p className="leading-relaxed">
                                                    {shipping?.address}, {shipping?.city}, {shipping?.state}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="max-h-[400px] space-y-3 overflow-y-auto p-4 lg:max-h-[calc(100vh-200px)]">
                                    <div
                                        className="flex gap-3 rounded-lg border border-gray-100 p-3 transition hover:bg-gray-50"
                                    >
                                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md border border-gray-200 bg-gray-50 sm:h-20 sm:w-20">
                                            {productImage ? (
                                                <img
                                                    src={productImage}
                                                    alt={product.productName || "Product"}
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-full items-center justify-center text-xs text-gray-400">
                                                    No Image
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex flex-1 flex-col justify-between">
                                            <h3 className="text-sm font-semibold text-gray-900 line-clamp-2">
                                                {product?.productName}
                                            </h3>
                                            <div className="space-y-1">
                                                {(selectedSize || selectedColor) && (
                                                    <p className="text-xs text-gray-600">
                                                        {[selectedSize && `Size: ${selectedSize}`, selectedColor && `Color: ${selectedColor}`]
                                                            .filter(Boolean)
                                                            .join(" · ")}
                                                    </p>
                                                )}
                                                <p className="text-xs text-gray-500">
                                                    Rs. {unitPrice.toLocaleString()} each
                                                </p>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-xs text-gray-500">
                                                        Qty: {quantity}
                                                    </span>
                                                    <span className="text-sm font-semibold text-gray-900">
                                                        Rs. {total.toLocaleString()}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>
                            {/* ORDER SUMMARY & ADDRESS - Full width on mobile, 3 cols on desktop */}
                            <div className="flex flex-col gap-4 sm:gap-6 lg:col-span-4">
                                {/* Order Summary */}
                                <div className="rounded-lg bg-white shadow-sm">
                                    <div className="border-b border-gray-200 bg-gray-50 px-4 py-3">
                                        <h2 className="text-sm font-semibold text-gray-900 mb-4">Invoice and Contact Info</h2>
                                        <h2 className="text-sm font-semibold text-gray-900">Order Details</h2>
                                    </div>

                                    <div className="space-y-4 px-4 py-5">
                                        <div className="flex items-center justify-between text-sm text-gray-600">
                                            <span>Items Total ({quantity} {quantity === 1 ? "Item" : "Items"})</span>
                                            <span>Rs. {total.toLocaleString()}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-sm text-gray-600">
                                            <span>Delivery Fee</span>
                                            <span>Rs. {deliveryFee.toLocaleString()}</span>
                                        </div>
                                        <div className="flex items-center justify-between border-t border-gray-200 pt-4 text-base font-bold text-gray-900 sm:text-lg">
                                            <span>Total Amount</span>
                                            <span>Rs. {finalTotal.toLocaleString()}</span>
                                        </div>
                                        <span className="text-xs flex text-gray-500 justify-end">All taxes included</span>
                                        <button
                                            onClick={handleProceedToPayment}
                                            className="w-full cursor-pointer rounded-lg bg-orange-500 py-3 font-semibold text-white shadow-md transition hover:bg-orange-600 active:scale-[0.98]"
                                        >
                                            Proceed to Pay
                                        </button>

                                        <p className="text-center text-xs text-gray-500">
                                            By placing your order, you agree to our terms and conditions
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}