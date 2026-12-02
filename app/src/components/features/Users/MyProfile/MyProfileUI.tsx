'use client'

import Image from "next/image";


export default function MyProfileUI({ userData }: {
    userData: {
        fullName: string;
        email: string;
        phone: number;
        profileImage?: string,
        addresses?: any
    }
}) {
    console.log(userData?.profileImage, "userData?.profileImage")
    return (
        <div className="space-y-6 text-gray-800">
            <div className="flex gap-2">
                <div>
                    <img
                        src={userData?.profileImage || "/user.png"}
                        className="w-24 h-24 p-1 rounded-full border object-cover"
                        alt="Profile"
                    />
                </div>
                <div className="space-y-1">
                    <h3 className="text-lg font-medium text-gray-900">{userData.fullName}</h3>
                    <p className="text-sm text-gray-500">{userData.email}</p>
                </div>
            </div>
            {["shippingAddress"].map((type) => {
                const a = userData?.addresses?.[type];
                return (
                    <div key={type} className="border border-gray-300 shadow p-4 rounded">
                        <h3 className="font-semibold mb-2 capitalize">
                            {type.replace("Address", "")} Address
                        </h3>
                        {a ? (
                            <>
                                <p>{a.address}</p>
                                <p>{a.city}, {a.state} - {a.zip}</p>
                                <p>Contact No:{userData.phone}</p>
                            </>
                        ) : (
                            <p className="text-gray-400">No address added</p>
                        )}
                    </div>
                );
            })}

        </div>
    );
}
