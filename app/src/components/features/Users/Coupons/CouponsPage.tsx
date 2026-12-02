"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchPrivate } from "@/app/server-action/api";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

export default function CouponsPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { data: couponsData, isLoading } = useQuery<any>({
    queryKey: ["coupon"],
    queryFn: () => fetchPrivate("coupons-list"),
  });

  const coupons = couponsData?.data || [];

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coupons?.map((coupon: any) => (
            <div
              key={coupon?.coupon?._id}
              className="relative rounded-3xl text-white p-5 shadow-lg overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #6d28d9, #9333ea)",
              }}
            >
              {/* Top Section */}
              <div className="flex items-center justify-between">
                <div className="bg-white/20 px-4 py-3 rounded-xl text-center">
                  <p className="text-2xl font-bold">
                    {coupon?.coupon?.discountValue || 0}%
                  </p>
                  <p className="text-xs">OFF</p>
                </div>

                <span className="text-xs bg-green-400/20 text-green-200 px-3 py-1 rounded-full">
                  ACTIVE
                </span>
              </div>

              {/* Middle */}
              <div className="mt-4 space-y-1">
                <p className="font-semibold">
                  Min. purchase Rs. {coupon?.coupon?.minimumPurchase || 0}
                </p>
                <p className="text-sm text-gray-200">
                  Valid: {new Date(coupon?.coupon?.startDate).toLocaleDateString()} -{" "}
                  {new Date(coupon?.coupon?.endDate).toLocaleDateString()}
                </p>
              </div>

              {/* Divider */}
              <div className="border-t border-dashed border-white/40 my-4"></div>

              {/* Stats */}
              <div className="grid grid-cols-4 text-center text-sm">
                <div>
                  <p className="font-bold">{coupon?.coupon?.maxUsage || 1}</p>
                  <p className="text-xs">Max uses</p>
                </div>
                <div>
                  <p className="font-bold">{coupon?.coupon?.maxUsagePerUser || 1}</p>
                  <p className="text-xs">Per user</p>
                </div>
                <div>
                  <p className="font-bold">{coupon?.coupon?.usagesCount || 0}</p>
                  <p className="text-xs">Used</p>
                </div>
                <div>
                  <p className="font-bold">
                    {(coupon?.coupon?.maxUsage || 1) - (coupon?.coupon?.usagesCount || 0)}
                  </p>
                  <p className="text-xs">Remaining</p>
                </div>
              </div>

              {/* Bottom Code */}
              <div className="mt-4 flex items-center justify-between bg-white/20 px-4 py-3 rounded-xl">
                <div>
                  <p className="tracking-widest font-semibold">
                    {coupon?.coupon?.code}
                  </p>
                  {copiedId === coupon?.coupon?._id && (
                    <span className="text-xs text-green-200">Copied!</span>
                  )}
                </div>
                <button
                  onClick={() => {
                  navigator.clipboard.writeText(coupon?.coupon?.code);
                  setCopiedId(coupon?.coupon?._id);
                  setTimeout(() => setCopiedId(null), 1500);
                }}
                  className="p-2 hover:bg-white/20 rounded"
                >
                  {copiedId === coupon?.coupon?._id ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
