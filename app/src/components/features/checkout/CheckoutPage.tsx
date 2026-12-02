"use client";

import { fetchPrivate } from "@/app/server-action/api";
import { useCart } from "@/app/src/context/CartContext";
import { useQuery } from "@tanstack/react-query";
import { Form, FormikProvider, useFormik } from "formik";
import { ArrowLeft, Check, Copy, Download, Edit3, MapPin, Phone, ShieldCheck, Upload, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { privateRequest } from "../../../../server-action/request";
import { LoadingState } from "../Cart/LoadingCart";
import { Input, Select } from "../Users/MyAddresses/MyAddressForm";
import CartNotFound from "./CartNotFound";
import QuantityInput from "../../UI/QuantityInput";
export default function CheckoutPage() {
  const [cart, setCart] = useState<any>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentScreen, setPaymentScreen] = useState(false);
  const [bank, setBank] = useState<any>(null);
  const [paymentQRBase64, setPaymentQRBase64] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [userData, setUserData] = useState<any>(null);
  const navigate = useRouter()
  const [selectedCouponId, setSelectedCouponId] = useState<any>(null);
  const [openEditAddress, setOpenEditAddress] = useState(false);
  const { refreshCart } = useCart();

  const { data: couponsData } = useQuery<any>({
    queryKey: ["coupon"],
    queryFn: () => fetchPrivate("coupons-list"),
  });

  // Skip assignments whose coupon was deleted or disabled (populate returns null)
  const coupons = (couponsData?.data || []).filter(
    (c: any) => c?.coupon?.code && c?.coupon?.isActive !== false && c?.isActive !== false
  );


  useEffect(() => {
    const ids = JSON.parse(localStorage.getItem("checkout_items") || "[]");
    setSelectedIds(ids);
    loadCart();
    loadUserData();
  }, []);

  const loadCart = async () => {
    try {
      const res = await privateRequest.get("mycart");
      const bankRes = await privateRequest.get("bank");
      setBank(bankRes?.data?.data?.banks);
      setCart(res?.data?.data);
    } catch {
      toast.error("Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  const loadUserData = async () => {
    try {
      const res = await privateRequest.get("profile");
      setUserData(res?.data?.data);
    } catch {
      toast.error("Failed to load user data");
    }
  };

  if (loading) return <LoadingState />;
  if (!cart) return <CartNotFound />;

  const selectedItems = cart?.productList?.filter((item: any) =>
    selectedIds.includes(item?.product?._id)
  );

  const total = selectedItems.reduce(
    (sum: number, item: any) => sum + item.totalAmount,
    0
  );

  const activeBank = bank
    ? bank.find((item: any) => item.isActive === true)
    : null;


  const selectedCoupon = coupons?.find(
    (c: any) => c?.coupon?.code === selectedCouponId
  );

  const discountAmount = selectedCoupon
    ? (total * selectedCoupon?.coupon.discountValue) / 100
    : 0;

  const finalTotal = total - discountAmount;
  const handleCheckout = async () => {
    if (!paymentQRBase64) return toast.error("Please upload payment QR");
    try {
      setIsSubmitting(true);
      const payload = {
        cartId: cart._id,
        date: new Date().toLocaleString(),
        transactionImage: paymentQRBase64,
        productList: selectedItems.map((item: any) => {
          const totalAmount = item.purchaseRate * item.quantity;
          return {
            product: item.product._id,
            size: item.size,
            color: item.color,
            mrpRate: item.purchaseRate,
            quantity: item.quantity,
            totalAmount: selectedCoupon ? finalTotal : totalAmount,
          };
        }),
        ...(selectedCouponId && {
          isCouponApplied: true,
          coupon: selectedCouponId,
        }),
      };


      const res = await privateRequest.post("transactions", payload);
      setIsSubmitting(false);
      localStorage.removeItem("checkout_items");
      toast.success("Order placed successfully!");
      refreshCart();
      navigate.push(`/order-success/${res?.data?.data?.predefinedBillNo}`);
    } catch {
      toast.error("Checkout failed");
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

  const handleCopy = async (field: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      toast.success(`${field} copied`);
      setTimeout(() => setCopiedField(null), 1500);
    } catch {
      toast.error("Failed to copy");
    }
  };

  const handleUploadQR = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!["image/png", "image/jpeg", "image/jpg"].includes(file.type)) {
      toast.error("Please upload a PNG or JPG image");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be 5 MB or smaller");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setPaymentQRBase64(reader.result as string);
    };

    reader.readAsDataURL(file);
  };

  const shipping = userData?.commonInfo?.contactInfo?.shippingAddress;
  const fullName = userData?.commonInfo?.personalInfo?.fullName;


  // Change an item's quantity and save the whole cart
  const handleQuantityChange = async (itemId: string, quantity: number) => {
    const previous = cart;
    const productList = cart.productList.map((i: any) =>
      i._id === itemId
        ? { ...i, quantity, totalAmount: Number(i.purchaseRate || 0) * quantity }
        : i
    );
    const totalAmount = productList.reduce((sum: number, i: any) => sum + i.totalAmount, 0);
    setCart({ ...cart, productList, totalAmount });

    try {
      await privateRequest.patch(`cart/${cart._id}`, {
        productList: productList.map((i: any) => ({
          product: i.product?._id,
          quantity: i.quantity,
          size: i.size,
          color: i.color,
          purchaseRate: i.purchaseRate,
          totalAmount: i.totalAmount,
        })),
        totalAmount,
      });
    } catch (error) {
      console.error("Quantity update failed:", error);
      setCart(previous);
      toast.error("Failed to update quantity");
    }
  };

  const handleProceedToPayment = () => {
    setPaymentScreen(true);
  };
  return (
    <div className="min-h-screen bg-gray-50 max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
      {paymentScreen ? (
        <div className="flex flex-col py-4 sm:py-6">
          {/* Header + steps */}
          <div className="mb-4 flex flex-col gap-4 rounded-lg bg-white px-4 py-4 shadow-sm sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPaymentScreen(false)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-gray-200 text-gray-700 transition hover:bg-gray-100"
                aria-label="Back to checkout"
              >
                <ArrowLeft size={18} />
              </button>
              <div>
                <h1 className="text-lg font-bold text-gray-900 sm:text-xl">Payment</h1>
                <p className="text-xs text-gray-500">Pay by bank QR and upload the receipt</p>
              </div>
            </div>

            <ol className="flex items-center gap-2 text-xs font-medium">
              <li className="flex items-center gap-1.5 text-green-600">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-600 text-white">
                  <Check size={14} />
                </span>
                Checkout
              </li>
              <li className="h-px w-8 bg-gray-300 sm:w-12" aria-hidden="true" />
              <li className="flex items-center gap-1.5 text-orange-600">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 text-white">
                  2
                </span>
                Payment
              </li>
            </ol>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
            {/* LEFT: steps */}
            <div className="flex flex-col gap-4 sm:gap-6 lg:col-span-8">
              {/* Step 1: Scan & Pay */}
              <section className="rounded-lg bg-white shadow-sm">
                <div className="flex items-center gap-2 border-b border-gray-200 px-4 py-3 sm:px-6">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-orange-600">1</span>
                  <h2 className="text-sm font-semibold text-gray-900">Scan &amp; Pay</h2>
                  <span className="ml-auto rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-600">
                    Pay Rs. {finalTotal.toLocaleString()}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-6 p-4 sm:grid-cols-2 sm:p-6">
                  {/* QR */}
                  <div className="flex flex-col items-center gap-3">
                    <div className="relative aspect-square w-full max-w-56 overflow-hidden rounded-xl border-2 border-gray-100 bg-white p-2 shadow-sm">
                      {activeBank?.bankQR ? (
                        <img
                          src={activeBank.bankQR}
                          alt={activeBank.bankName}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-xs text-gray-400">
                          No QR Available
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={handleDownloadQR}
                      disabled={!activeBank?.bankQR}
                      className="flex cursor-pointer items-center gap-2 rounded-md bg-orange-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-orange-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Download size={14} />
                      Download QR
                    </button>
                  </div>

                  {/* Bank details (shown above the QR on mobile) */}
                  <div className="order-first flex flex-col gap-3 sm:order-none">
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Bank Details
                    </h3>
                    <dl className="divide-y divide-gray-100 rounded-lg border border-gray-200 text-sm">
                      {[
                        { label: "A/C Holder Name", value: activeBank?.accountHolderName },
                        { label: "Account Number", value: activeBank?.accountNumber },
                        { label: "Bank Name", value: activeBank?.bankName },
                        { label: "Bank Branch", value: activeBank?.bankBranch },
                      ].map((row) => (
                        <div key={row.label} className="flex items-center justify-between gap-3 px-3 py-2.5">
                          <dt className="shrink-0 text-xs text-gray-500">{row.label}</dt>
                          <dd className="flex min-w-0 items-center gap-2">
                            <span className="break-all text-right font-medium text-gray-900">
                              {row.value || "-"}
                            </span>
                            {row.value && (
                              <button
                                type="button"
                                onClick={() => handleCopy(row.label, row.value)}
                                className="shrink-0 cursor-pointer rounded p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                                aria-label={`Copy ${row.label}`}
                              >
                                {copiedField === row.label ? (
                                  <Check size={14} className="text-green-600" />
                                ) : (
                                  <Copy size={14} />
                                )}
                              </button>
                            )}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <ul className="space-y-1.5 rounded-lg bg-blue-50 p-3 text-xs text-blue-900">
                      <li>• Scan the QR with your banking or wallet app.</li>
                      <li>• Pay exactly <strong>Rs. {finalTotal.toLocaleString()}</strong>.</li>
                      <li>• Take a screenshot of the successful payment.</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Step 2: Upload proof */}
              <section className="rounded-lg bg-white shadow-sm">
                <div className="flex items-center gap-2 border-b border-gray-200 px-4 py-3 sm:px-6">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-orange-600">2</span>
                  <h2 className="text-sm font-semibold text-gray-900">Upload Payment Screenshot</h2>
                  {paymentQRBase64 && (
                    <span className="ml-auto flex items-center gap-1 text-xs font-medium text-green-600">
                      <Check size={14} /> Uploaded
                    </span>
                  )}
                </div>

                <div className="p-4 sm:p-6">
                  <label className="group relative flex h-56 w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-lg border-2 border-dashed border-gray-300 transition hover:border-orange-400 hover:bg-orange-50">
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
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                          <Upload size={22} />
                        </span>
                        <span className="mt-3 text-sm font-medium text-gray-700">
                          Click to upload payment screenshot
                        </span>
                        <span className="mt-1 text-xs text-gray-400">
                          PNG, JPG, JPEG · up to 5 MB
                        </span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/jpg"
                      onChange={handleUploadQR}
                      className="hidden"
                    />
                  </label>

                  {paymentQRBase64 && (
                    <button
                      type="button"
                      onClick={() => setPaymentQRBase64(null)}
                      className="mt-3 flex cursor-pointer items-center gap-1 text-xs font-medium text-red-600 hover:text-red-700"
                    >
                      <X size={14} /> Remove screenshot
                    </button>
                  )}
                </div>
              </section>
            </div>

            {/* RIGHT: order summary */}
            <aside className="lg:col-span-4">
              <div className="overflow-hidden rounded-lg bg-white shadow-sm lg:sticky lg:top-28">
                <div className="border-b border-gray-200 bg-gray-50 px-4 py-3">
                  <h2 className="text-sm font-semibold text-gray-900">Order Summary</h2>
                </div>


                <div className="space-y-3 px-4 py-4">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Items Total ({selectedItems?.length} Items)</span>
                    <span>Rs. {total.toLocaleString()}</span>
                  </div>

                  {selectedCoupon && (
                    <div className="flex items-center justify-between text-sm text-green-600">
                      <span>Discount ({selectedCoupon?.coupon?.discountValue}%)</span>
                      <span>- Rs. {discountAmount.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Delivery Fee</span>
                    <span>Rs. 0</span>
                  </div>

                  <div className="flex items-center justify-between border-t border-gray-200 pt-3 text-base font-bold text-gray-900 sm:text-lg">
                    <span>Total Amount</span>
                    <span>Rs. {finalTotal.toLocaleString()}</span>
                  </div>
                  <p className="text-right text-xs text-gray-500">All taxes included</p>

                  <button
                    onClick={handleCheckout}
                    disabled={isSubmitting || !paymentQRBase64}
                    className="w-full cursor-pointer rounded-lg bg-orange-500 py-3 font-semibold text-white shadow-md transition hover:bg-orange-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? "Placing Order..." : "Place Order"}
                  </button>
                  {!paymentQRBase64 && (
                    <p className="text-center text-xs text-gray-500">
                      Upload your payment screenshot to place the order
                    </p>
                  )}

                  <p className="flex items-center justify-center gap-1.5 pt-1 text-xs text-gray-500">
                    <ShieldCheck size={14} className="text-green-600" />
                    Your payment is verified before dispatch
                  </p>
                </div>
              </div>
            </aside>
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
                    Order Items ({selectedItems.length})
                  </h2>
                </div>

                <div className=" rounded-lg border border-gray-200 bg-white shadow-sm lg:block">
                  <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50 px-4 py-3">
                    <h2 className="text-sm font-semibold text-gray-900">
                      Shipping Address
                    </h2>
                    <button
                      onClick={() => setOpenEditAddress(true)}
                      className="flex cursor-pointer items-center gap-1 text-xs font-medium text-orange-600 transition hover:text-orange-700"
                    >
                      <Edit3 size={12} />
                      Edit
                    </button>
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
                  {selectedItems.map((item: any) => (
                    <div
                      key={item._id}
                      className="flex gap-3 rounded-lg border border-gray-100 p-3 transition hover:bg-gray-50"
                    >
                      <div className="relative h-16 w-16 shrink-0 rounded-md border border-gray-200 sm:h-20 sm:w-20">
                        {item.product.images?.[0]?.image ? (
                          <img
                            src={item.product.images[0].image}
                            alt={item.product.productName}
                            className="rounded-md object-cover"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-xs text-gray-400">
                            No Image
                          </div>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2">
                          {item.product.productName}
                        </h3>
                        <div className="space-y-1">
                          <p className="text-xs text-gray-600">
                            {item.size}
                          </p>
                          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                            <div className="flex items-center gap-2 text-xs text-gray-600">
                              <span>Qty:</span>
                              <QuantityInput
                                size="sm"
                                value={Number(item.quantity) || 1}
                                min={Number(item.product?.minimumOrderQuantity) || 1}
                                max={Number(item.product?.stockCount) || Infinity}
                                onChange={(qty) => handleQuantityChange(item._id, qty)}
                              />
                              <span>× Rs. {Number(item.purchaseRate || 0).toLocaleString()}</span>
                            </div>
                            <span className="text-sm font-semibold text-gray-900">
                              = Rs. {(Number(item.quantity || 0) * Number(item.purchaseRate || 0)).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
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

                  {/* Coupon Code Selected */}
                  <div className="space-y-3 px-4 py-4">
                    <h3 className="text-sm font-semibold text-gray-900">Apply Coupon</h3>

                    {coupons.length === 0 && (
                      <p className="text-xs text-gray-500">No coupons available</p>
                    )}

                    {coupons?.map((coupon: any) => {
                      const isSelected = selectedCouponId === coupon?.coupon?.code;

                      return (
                        <div
                          key={coupon?.coupon?.code}
                          onClick={() =>
                            setSelectedCouponId(isSelected ? null : coupon?.coupon?.code)
                          }
                          className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 transition 
        ${isSelected
                              ? "border-orange-500 bg-orange-50"
                              : "border-gray-200 bg-white hover:border-orange-300"
                            }`}
                        >
                          {/* LEFT SIDE */}
                          <div className="flex items-center gap-4">
                            {/* Discount Box */}
                            <div
                              className={`flex h-12 w-12 items-center justify-center rounded-lg font-bold 
            ${isSelected
                                  ? "bg-orange-500 text-white"
                                  : "bg-gray-100 text-gray-700"
                                }`}
                            >
                              {coupon?.coupon?.discountValue}%
                            </div>

                            {/* Coupon Info */}
                            <div className="flex flex-col">
                              <span className="text-sm font-semibold text-gray-900">
                                {coupon?.coupon?.code}
                              </span>
                              <span className="text-xs text-gray-500">
                                Flat {coupon?.coupon?.discountValue}% off on your order
                              </span>
                            </div>
                          </div>

                          {/* RIGHT SIDE (Radio Circle) */}
                          <div
                            className={`h-5 w-5 rounded-full border-2 flex items-center justify-center
          ${isSelected
                                ? "border-orange-500"
                                : "border-gray-300"
                              }`}
                          >
                            {isSelected && (
                              <div className="h-2.5 w-2.5 rounded-full bg-orange-500"></div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="space-y-4 px-4 py-5">
                    <div className="space-y-4 px-4 py-5">
                      {/* Items Total */}
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>Items Total ({selectedItems?.length} Items)</span>
                        <span>Rs. {total.toLocaleString()}</span>
                      </div>

                      {/* Discount */}
                      {selectedCoupon && (
                        <div className="flex items-center justify-between text-sm text-green-600">
                          <span>Discount ({selectedCoupon?.coupon?.discountValue}%)</span>
                          <span>Rs. {discountAmount.toLocaleString()}</span>
                        </div>
                      )}

                      {/* Delivery */}
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>Delivery Fee</span>
                        <span>Rs. 0</span>
                      </div>

                      {/* Final Total */}
                      <div className="flex items-center justify-between border-t border-gray-200 pt-4 text-base font-bold text-gray-900 sm:text-lg">
                        <span>Total Amount</span>
                        <span>Rs. {finalTotal.toLocaleString()}</span>
                      </div>

                      {/* Savings */}
                      {selectedCoupon && (
                        <p className="text-xs text-green-600 text-right">
                          You saved Rs. {discountAmount.toLocaleString()} 🎉
                        </p>
                      )}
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

      <EditAddressModal
        isOpen={openEditAddress}
        onClose={() => setOpenEditAddress(false)}
        setUserData={setUserData}
      />
    </div>
  );
}




interface EditAddressModalProps {
  isOpen: boolean;
  onClose: () => void;
  setUserData: React.Dispatch<React.SetStateAction<any>>;
}

function EditAddressModal({
  isOpen,
  onClose,
  setUserData,
}: EditAddressModalProps) {
  const [userData, setUsersData] = useState<any>({
    fullName: "",
    phone: 0,
    email: "",
    _id: "",
    contactInfo: {
      shippingAddress: {
        address: "",
        city: "",
        state: "",
        zip: "",
      },
    },
  });

  const formik = useFormik({
    initialValues: {
      fullName: userData?.fullName || "",
      phone: userData?.phone || 0,
      email: userData?.email || "",
      contactInfo: {
        shippingAddress: {
          address: userData?.contactInfo?.shippingAddress?.address || "",
          city: userData?.contactInfo?.shippingAddress?.city || "",
          state: userData?.contactInfo?.shippingAddress?.state || "",
          zip: userData?.contactInfo?.shippingAddress?.zip || "",
        },
      },
    },
    enableReinitialize: true,
    onSubmit: async (updatedData: any) => {
      console.log(updatedData, "updatedData")
      try {
        const res = await privateRequest.patch(`/user/${userData._id}`, {
          phone: updatedData?.phone || userData?.phone,
          commonInfo: {
            personalInfo: {
              fullName: updatedData?.fullName || userData?.fullName,
            },
            contactInfo: {
              shippingAddress: {
                address: updatedData?.contactInfo?.shippingAddress?.address || userData?.contactInfo?.shippingAddress?.address,
                city: updatedData?.contactInfo?.shippingAddress?.city || userData?.contactInfo?.shippingAddress?.city,
                state: updatedData?.contactInfo?.shippingAddress?.state || userData?.contactInfo?.shippingAddress?.state,
                zip: updatedData?.contactInfo?.shippingAddress?.zip || userData?.contactInfo?.shippingAddress?.zip,
              },
            },
          },
        });
        localStorage.setItem("fullName", updatedData?.fullName || '');
        const response = await privateRequest.get("profile");
        const data: any = response.data.data;
        setUserData(data);
        setUsersData({
          _id: data._id,
          fullName: data?.commonInfo?.personalInfo?.fullName || "",
          phone: data?.phone || 0,
          contactInfo: {
            shippingAddress: {
              address:
                data?.commonInfo?.contactInfo?.shippingAddress?.address || "",
              city:
                data?.commonInfo?.contactInfo?.shippingAddress?.city || "",
              state:
                data?.commonInfo?.contactInfo?.shippingAddress?.state || "",
              zip:
                data?.commonInfo?.contactInfo?.shippingAddress?.zip || "",
            },
          },
        });
        toast.success("Profile updated successfully");
        onClose();
      } catch (error) {
        console.error("Profile update failed:", error);
        toast.error("Failed to update profile");
      }

    },
  });


  useEffect(() => {
    const loadUserData = async () => {
      try {
        const res = await privateRequest.get("profile");
        const data: any = res.data.data;
        setUsersData({
          _id: data._id,
          fullName: data?.commonInfo?.personalInfo?.fullName || "",
          phone: data?.phone || 0,
          contactInfo: {
            shippingAddress: {
              address:
                data?.commonInfo?.contactInfo?.shippingAddress?.address || "",
              city:
                data?.commonInfo?.contactInfo?.shippingAddress?.city || "",
              state:
                data?.commonInfo?.contactInfo?.shippingAddress?.state || "",
              zip:
                data?.commonInfo?.contactInfo?.shippingAddress?.zip || "",
            },
          },
        });
      } catch (error) {
        console.error(error);
        toast.error("Failed to load user data");
      }
    };
    loadUserData();
  }, [])

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  return (
    <div
      className={`fixed inset-0 z-[60] flex items-end justify-center bg-black/50 backdrop-blur-sm transition-opacity sm:items-center sm:p-4 ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      onClick={onClose}
      aria-hidden={!isOpen}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-address-title"
        onClick={(e) => e.stopPropagation()}
        className={`flex max-h-[90vh] w-full flex-col rounded-t-2xl bg-white shadow-2xl transition-transform sm:max-w-lg sm:rounded-2xl ${isOpen ? "translate-y-0 sm:scale-100" : "translate-y-4 sm:scale-95"
          }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-gray-200 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600">
              <MapPin size={20} />
            </span>
            <div>
              <h2 id="edit-address-title" className="text-lg font-semibold text-gray-900">
                Edit Delivery Address
              </h2>
              <p className="text-xs text-gray-500">Your order will be delivered to this address</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full p-1.5 text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <FormikProvider value={formik}>
          <Form onSubmit={formik.handleSubmit} className="flex min-h-0 flex-1 flex-col">
            {/* Body */}
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
              <div>
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Contact
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Input label="Full Name" name="fullName" placeholder="Enter your full name" />
                  <Input label="Phone" name="phone" placeholder="98********" />
                </div>
              </div>

              <div>
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Address
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Select label="State" name="contactInfo.shippingAddress.state" />
                  <Input label="City" name="contactInfo.shippingAddress.city" placeholder="Enter City" />
                  <Input label="ZIP" name="contactInfo.shippingAddress.zip" placeholder="Enter ZIP" />
                  <div className="sm:col-span-2">
                    <Input
                      label="Address"
                      name="contactInfo.shippingAddress.address"
                      placeholder="Street, tole, landmark"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="flex justify-end gap-3 border-t border-gray-200 bg-gray-50 px-5 py-3 sm:rounded-b-2xl">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-lg border border-gray-300 bg-white px-5 py-2 text-sm font-medium text-gray-800 transition hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={formik.isSubmitting}
                className="cursor-pointer rounded-lg bg-[#f85606] px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#e24e05] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {formik.isSubmitting ? "Saving..." : "Save Address"}
              </button>
            </div>
          </Form>
        </FormikProvider>
      </div>
    </div>
  );
}