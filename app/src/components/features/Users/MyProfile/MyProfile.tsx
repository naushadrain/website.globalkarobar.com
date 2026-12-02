"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "../DashboardLayout";
import MyProfileForm, { ProfileFormValues } from "./MyProfileForm";
import MyProfileUI from "./MyProfileUI";
import { IUser } from "../../../../types/global.types";
import { privateRequest } from "@/app/server-action/request";
import toast from "react-hot-toast";

export default function MyProfile() {
  const [isEdit, setIsEdit] = useState(false);
  const [loading, setLoading] = useState(false);

  const [userData, setUserData] = useState<any>({
    fullName: "",
    phone: 0,
    email: "",
    _id: "",
    profileImage: "",
    addresses: {
      shippingAddress: {
        contactNo: "",
        address: "",
        city: "",
        state: "",
        zip: "",
      },
    },
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const res = await privateRequest.get("profile");
        const data: IUser = res.data.data;

        setUserData({
          _id: data._id,
          fullName: data?.commonInfo?.personalInfo?.fullName || "",
          phone: data?.phone || 0,
          email: data?.email || "",
          profileImage: data?.identityInformation?.profileImage || "",
          addresses: {
            shippingAddress: {
              contactNo:
                data?.commonInfo?.contactInfo?.shippingAddress?.contactNo || "",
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
        console.error("Profile fetch failed:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleSave = async (updatedData: ProfileFormValues) => {
    try {
      const res = await privateRequest.patch(`/user/${userData._id}`, {
        phone: updatedData.phone,
        commonInfo: {
          personalInfo: {
            fullName: updatedData.fullName,
          },
          contactInfo: {
            shippingAddress: {
              contactNo: updatedData.shipping.contactNo,
              address: updatedData.shipping.address,
              city: updatedData.shipping.city,
              state: updatedData.shipping.state,
              zip: updatedData.shipping.zip,
            },
          },
        },
        identityInformation: {
          profileImage: updatedData.profileImage,
        },
      });
      localStorage.setItem("fullName", updatedData?.fullName || '');
      window.location.reload();
      const data = res.data.data;
      setUserData({
        _id: data?._id,
        fullName: data?.commonInfo?.personalInfo?.fullName,
        phone: data?.phone,
        email: data?.email,
        profileImage: data?.identityInformation?.profileImage,
        addresses: {
          shippingAddress: data?.commonInfo?.contactInfo?.shippingAddress,
        },
      });
      
      localStorage.setItem("profileImage", data?.identityInformation?.profileImage || '');
      toast.success("Profile updated!");
      setIsEdit(false);
    } catch {
      toast.error("Update failed");
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl p-8 mx-auto bg-white rounded-2xl">
        <div className="flex justify-end">
          {!isEdit && (
            <button
              onClick={() => setIsEdit(true)}
              className="bg-orange-500 text-gray-900 font-medium px-4 py-2 rounded-md"
            >
              Edit Profile
            </button>
          )}
        </div>

        {loading ? (
          <div className="flex justify-center py-12">Loading...</div>
        ) : isEdit ? (
          <MyProfileForm
            userData={userData}
            onSave={handleSave}
            onCancel={() => setIsEdit(false)}
          />
        ) : (
          <MyProfileUI userData={userData} />
        )}
      </div>
    </DashboardLayout>
  );
}
