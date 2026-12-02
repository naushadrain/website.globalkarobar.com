'use client';

import { privateRequest } from '@/app/server-action/request';
import { IUser } from '../../../../types/global.types';
import { decodeToken } from '../../../../utils/decodeToken.utils';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import toast from 'react-hot-toast';
import * as Yup from 'yup';



export const NEPAL_STATES = [
    'Koshi Province',
    'Madhesh Province',
    'Bagmati Province',
    'Gandaki Province',
    'Lumbini Province',
    'Karnali Province',
    'Sudurpashchim Province',
];

const validationSchema = Yup.object({
    shipping: Yup.object({
        contactNo: Yup.string().required('Contact number is required'),
        state: Yup.string().required('State is required'),
        city: Yup.string().required('City is required'),
        zip: Yup.string().required('ZIP is required'),
        address: Yup.string().required('Address is required'),
    }),
});

export default function VendorAddressForm({ onSaved, userInfo }: { onSaved: () => void, userInfo: IUser | null }) {
    return (
        <Formik
            initialValues={{
                shipping: {
                    contactNo: userInfo?.commonInfo?.contactInfo?.shippingAddress?.contactNo || '',
                    state: userInfo?.commonInfo?.contactInfo?.shippingAddress?.state || '',
                    city: userInfo?.commonInfo?.contactInfo?.shippingAddress?.city || '',
                    zip: userInfo?.commonInfo?.contactInfo?.shippingAddress?.zip || '',
                    address: userInfo?.commonInfo?.contactInfo?.shippingAddress?.address || '',
                },
            }}
            enableReinitialize
            validationSchema={validationSchema}
            onSubmit={async (values, { setSubmitting }) => {
                const token = localStorage.getItem('customer_token');
                const user = decodeToken(token || '');
                const payload = {
                    commonInfo: {
                        personalInfo: {
                            fullName: userInfo?.commonInfo?.personalInfo?.fullName,
                            dob: userInfo?.commonInfo?.personalInfo?.dob,
                            nationality: userInfo?.commonInfo?.personalInfo?.nationality,
                            gender: userInfo?.commonInfo?.personalInfo?.gender
                        },
                        contactInfo: {
                            shippingAddress: {
                                contactNo: values.shipping.contactNo,
                                address: values.shipping.address,
                                city: values.shipping.city,
                                state: values.shipping.state,
                                zip: values.shipping.zip,
                            },
                        }
                    }
                }
                try {
                    const res = await privateRequest.patch(`user/${user?.id}`, payload);
                    if (res?.status === 200) {
                        toast.success(res?.data?.message || 'Address saved successfully!');
                        setSubmitting(false);
                        onSaved();
                    }
                } catch (error: any) {
                    toast.error(error?.response?.data?.message || 'Server error. Please try again.');
                }
            }}
        >
            {({ isSubmitting }) => (
                <Form className="space-y-6">
                  
                </Form>
            )}
        </Formik>
    );
}



export function Input({ label, name, placeholder }: { label: string; name: string, placeholder: string; }) {
    return (
        <div>
            <label className="text-sm font-medium text-gray-800">{label}</label>
            <Field
                name={name}
                className="w-full border border-gray-400 p-2 outline-none rounded text-gray-900 placeholder:text-gray-500"
                placeholder={placeholder}
            />
            <ErrorMessage
                name={name}
                component="div"
                className="text-red-500 text-xs"
            />
        </div>
    );
}

export function Select({ label, name }: { label: string; name: string }) {
    return (
        <div>
            <label className="text-sm font-medium text-gray-800">{label}</label>
            <Field
                as="select"
                name={name}
                className="w-full border border-gray-400 p-2 outline-none rounded bg-white text-gray-900"
            >
                <option value="">Select {label}</option>
                {NEPAL_STATES.map((state) => (
                    <option key={state} value={state}>
                        {state}
                    </option>
                ))}
            </Field>
            <ErrorMessage
                name={name}
                component="div"
                className="text-red-500 text-xs"
            />
        </div>
    );
}
