"use client";

import { FieldArray, Form, Formik } from "formik";
import Image from "next/image";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { privateRequest } from "../../../.../../../../server-action/request";
import { IUser } from "../../../../types/global.types";
import DashboardLayout from "../DashboardLayout";
import Input from './Input';
import Select from "./Select";
export const KycVerificationPage = () => {
    const [userData, setUserData] = useState<IUser | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            const res = await privateRequest.get(`profile`);
            setUserData(res?.data?.data);
            setLoading(false);
        };
        loadData();
    }, []);

    if (loading) return <div className="p-6 text-center">
        <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-gray-900 border-r-transparent"></div>
        <p className="mt-3 text-gray-600">Loading...</p>
    </div>;

    const initialValues = {
        businessName: userData?.organization?.organizationName || "",
        businessAddress: userData?.organization?.address || "",
        businessContact: userData?.organization?.contactNo || "",
        businessEmail: userData?.organization?.email || "",
        website: userData?.organization?.website || "",
        pan: userData?.organization?.PAN || "",
        organizationLogo: userData?.organization?.organizationLogo || "",
        identityInformation: {
            primaryIdNo: userData?.identityInformation?.primaryIdNo || "",
            identityDocuments: userData?.identityInformation?.identityDocuments || [
                {
                    documentNumber: "",
                    documentType: "",
                    documentImages: [],
                },
            ],
        },

    };

    const handleSubmit = async (values: any) => {
        try {
            const payload = {
                organizationInformation: {
                    organizationName: values.businessName,
                    address: values.businessAddress,
                    contactNo: values.businessContact,
                    email: values.businessEmail,
                    website: values.website,
                    PAN: values.pan,
                    organizationLogo: values.organizationLogo
                },
                identityInformation: {
                    primaryIdNo: values.identityInformation.primaryIdNo,
                    identityDocuments: values.identityInformation.identityDocuments,
                },
            }
            const response = await privateRequest.patch(`user/${userData?._id}`, payload);
            console.log(response);
            if (response.status === 200) {
                toast.success('KYC updated successfully');
            }
        } catch (error: any) {
            console.error('Error updating KYC:', error);
            toast.error(error.response.data.message || 'Failed to update KYC');
        }
    };



    return (
        <DashboardLayout>
            <Formik
                enableReinitialize
                initialValues={initialValues}
                onSubmit={handleSubmit}
            >
                {({ values, setFieldValue, handleChange, isSubmitting }) => {
                    const handleDocImageChange = async (
                        e: React.ChangeEvent<HTMLInputElement>,
                        index: number
                    ) => {
                        const files = e.target.files;
                        if (!files) return;

                        const docs = [...values.identityInformation.identityDocuments];

                        const base64Images = await Promise.all(
                            Array.from(files).map(
                                (file) =>
                                    new Promise<string>((resolve) => {
                                        const reader = new FileReader();
                                        reader.onloadend = () => resolve(reader.result as string);
                                        reader.readAsDataURL(file);
                                    })
                            )
                        );

                        docs[index].documentImages = [
                            ...(docs[index].documentImages || []),
                            ...base64Images,
                        ];

                        setFieldValue("identityInformation.identityDocuments", docs);
                    };


                    const removeDocImage = (docIndex: number, imgIndex: number) => {
                        const docs: any = [...values.identityInformation.identityDocuments];
                        docs[docIndex].documentImages.splice(imgIndex, 1);

                        setFieldValue("identityInformation.identityDocuments", docs);
                    };
                    return (
                        <Form className="max-w-6xl text-black mx-auto p-6 space-y-8">
                            <div className="space-y-4 border border-gray-300 my-4 p-4">
                                <h1 className="text-2xl font-bold">Identity Verification</h1>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <Input
                                        id="businessName"
                                        label="Business Name"
                                        name="businessName"
                                        value={values.businessName}
                                        onChange={handleChange}
                                        placeholder="Enter business name"
                                        required
                                    />
                                </div>
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold">Identity Verification</h1>
                                <FieldArray name="identityInformation.identityDocuments">
                                    {({ push, remove }) => (
                                        <div className="space-y-6">
                                            {values?.identityInformation?.identityDocuments?.map((doc, index) => (
                                                <div
                                                    key={index}
                                                    className="border border-gray-300 p-4 rounded-md bg-white relative"
                                                >
                                                    <div className="grid  gap-4">

                                                        <Input
                                                            id={`identityInformation.identityDocuments.${index}.documentNumber`}
                                                            label="Document Number"
                                                            name={`identityInformation.identityDocuments.${index}.documentNumber`}
                                                            value={doc.documentNumber}
                                                            onChange={handleChange}
                                                            placeholder="Enter document number"
                                                        />

                                                        <Select
                                                            id={`identityInformation.identityDocuments.${index}.documentType`}
                                                            label="Document Type"
                                                            name={`identityInformation.identityDocuments.${index}.documentType`}
                                                            value={doc.documentType as string}
                                                            onChange={handleChange}
                                                            placeholder="Select document type"
                                                            options={[
                                                                { label: "Citizenship", value: "CITIZENSHIP" },
                                                                { label: "PAN", value: "PAN" },
                                                                { label: "Passport", value: "PASSPORT" },
                                                                { label: "Driving License", value: "DL" },
                                                            ]}
                                                        />

                                                        {/* Images Upload (multiple) */}
                                                        <div>
                                                            <label className="block text-sm font-medium mb-1">
                                                                Document Images
                                                            </label>

                                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                                                {doc?.documentImages?.map((img, imgIndex) => (
                                                                    <div
                                                                        key={imgIndex}
                                                                        className="relative w-24 h-24 border rounded overflow-hidden"
                                                                    >
                                                                        <img
                                                                            alt={`Document Image ${imgIndex + 1}`}
                                                                            src={img}
                                                                            className="w-full h-full object-cover"
                                                                        />

                                                                        <button
                                                                            type="button"
                                                                            onClick={() => removeDocImage(index, imgIndex)}
                                                                            className="absolute top-1 right-1 bg-red-600 text-white text-xs px-1 rounded"
                                                                        >
                                                                            ✕
                                                                        </button>
                                                                    </div>
                                                                ))}

                                                                {/* Upload Box */}
                                                                <label className="cursor-pointer w-24 h-24 border-2 border-dashed rounded flex flex-col items-center justify-center text-xs text-gray-400 hover:border-orange-500">
                                                                    + Add
                                                                    <input
                                                                        type="file"
                                                                        accept="image/*"
                                                                        multiple
                                                                        hidden
                                                                        onChange={(e) => handleDocImageChange(e, index)}
                                                                    />
                                                                </label>
                                                            </div>
                                                        </div>


                                                    </div>

                                                    {/* Remove Button */}
                                                    {values?.identityInformation?.identityDocuments?.length > 1 && (
                                                        <button
                                                            type="button"
                                                            onClick={() => remove(index)}
                                                            className="absolute top-2 right-2 text-red-500 text-sm"
                                                        >
                                                            ✕ Remove
                                                        </button>
                                                    )}
                                                </div>
                                            ))}

                                            {/* Add Button */}
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    push({
                                                        documentNumber: "",
                                                        documentType: "",
                                                        documentImages: [],
                                                    })
                                                }
                                                className="bg-orange-600 text-white px-4 py-2 rounded-md"
                                            >
                                                + Add Another Document
                                            </button>
                                        </div>
                                    )}
                                </FieldArray>
                            </div>
                            <div className="flex justify-end">
                                <button
                                    disabled={isSubmitting}
                                    type="submit" className="px-6 cursor-pointer py-2 bg-orange-600 text-white rounded">
                                    {isSubmitting ? "Please wait..." : "Submit for Verification"}
                                </button>
                            </div>

                        </Form>
                    )
                }}
            </Formik>
        </DashboardLayout>
    );
};

