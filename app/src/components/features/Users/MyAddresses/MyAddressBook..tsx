'use client';
import { useEffect, useState } from "react";
import DashboardLayout from "../DashboardLayout";
import VendorAddressForm from "./MyAddressForm";
import { privateRequest } from "../../../../../server-action/request";
import { IUser } from "../../../../types/global.types";

export default function MyAddressBook() {
    const [addresses, setAddresses] = useState<any>(null);
    const [showForm, setShowForm] = useState(false);
    const [userData, setUserData] = useState<IUser | null>(null);

    const loadData = async () => {
        const res = await privateRequest.get(`profile`);
        const data: IUser = res?.data?.data;
        setUserData(data);
        setAddresses(data?.commonInfo?.contactInfo);
    };

    useEffect(() => {
        loadData();
    }, []);

    return (
        <DashboardLayout>
            <div className="px-4 py-6">
                <div className="flex justify-between mb-6">
                    <h1 className="text-3xl font-bold">My Address Book</h1>
                    <button
                        onClick={() => setShowForm(true)}
                        className="cursor-pointer bg-[#f85606] text-white px-4 py-2 rounded"
                    >
                        Add / Edit Address
                    </button>
                </div>

                {showForm ? (
                    <VendorAddressForm
                        userInfo={userData}
                        onSaved={() => {
                            setShowForm(false);
                            loadData();
                        }}

                    />
                ) : (
                    <div className="grid grid-cols-2 gap-6">
                        {["shippingAddress"].map((type) => {
                            const a = addresses?.[type];
                            return (
                                <div key={type} className="border border-gray-300 shadow p-4 rounded">
                                    <h3 className="font-semibold mb-2 capitalize">
                                        {type.replace("Address", "")} Address
                                    </h3>
                                    {a ? (
                                        <>
                                            <p>{a.address}</p>
                                            <p>{a.city}, {a.state} - {a.zip}</p>
                                            <p>📞 {a.contactNo}</p>
                                        </>
                                    ) : (
                                        <p className="text-gray-400">No address added</p>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
