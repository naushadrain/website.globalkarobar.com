"use client";

import { privateRequest } from "@/app/server-action/request";
import { IUser } from "@/app/src/types/global.types";
import { useEffect, useState } from "react";
import { MapPin, Phone, Edit3 } from "lucide-react";
import Link from "next/link";

export const ShowAddressDetails = () => {
  const [userData, setUserData] = useState<IUser | null>(null);

  useEffect(() => {
    const loadData = async () => {
      const res = await privateRequest.get("profile");
      const data: IUser = res?.data?.data;
      setUserData(data);
    };
    loadData();
  }, []);

  const shipping = userData?.commonInfo?.contactInfo?.shippingAddress;
  const fullName = userData?.commonInfo?.personalInfo?.fullName;

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50 px-6 py-4">
        <h2 className="text-lg font-semibold text-gray-900">
          Delivery Address
        </h2>
        <Link
          href="/my-address"
          className="flex items-center gap-1.5 text-sm font-medium text-orange-600 transition hover:text-orange-700"
        >
          <Edit3 size={14} />
          Edit
        </Link>
      </div>

      {/* Content */}
      <div className="space-y-4 px-6 py-5">
        {/* Name & Phone */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <h3 className="text-base font-semibold text-gray-900">{fullName}</h3>
          <div className="flex items-center gap-1.5 text-sm text-gray-600">
            <Phone size={14} className="text-gray-400" />
            {userData?.phone}
          </div>
        </div>

        {/* Address */}
        <div className="flex items-start gap-3">
          <span className="inline-flex rounded-full bg-orange-500 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-white">
            Home
          </span>
          <div className="flex flex-1 items-start gap-2 text-sm text-gray-700">
            <MapPin size={16} className="mt-0.5 flex-shrink-0 text-gray-400" />
            <p className="leading-relaxed">
              {shipping?.address}, {shipping?.city}, {shipping?.state}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};