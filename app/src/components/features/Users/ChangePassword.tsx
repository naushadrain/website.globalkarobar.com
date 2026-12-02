'use client';

import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import DashboardLayout from './DashboardLayout';
import { decodeToken } from '../../../utils/decodeToken.utils';
import { privateRequest } from '../../../../server-action/request';
import toast from 'react-hot-toast';
import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';


interface ChangePasswordFormValues {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
}

const validationSchema = Yup.object({
    currentPassword: Yup.string().required('Old Password is required'),
    newPassword: Yup.string()
        .min(8, 'Password must be at least 8 characters')
        .matches(/[a-z]/, 'Must contain at least one lowercase letter')
        .matches(/[A-Z]/, 'Must contain at least one uppercase letter')
        .matches(/[0-9]/, 'Must contain at least one number')
        .matches(/[!@#$%^&*(),.?":{}|<>]/, 'Must contain at least one special character')
        .required('New Password is required'),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref('newPassword')], 'Passwords must match')
        .required('Confirm Password is required'),
});

export const ChangePassword = () => {
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const handleSubmit = async (
        values: ChangePasswordFormValues,
        { resetForm }: { resetForm: () => void }
    ) => {
        const token = localStorage.getItem('customer_token');
        const user = decodeToken(token!);
        try {
            const response = await privateRequest.patch(`user/change-password`, {
                username: user?.email,
                oldPassword: values.currentPassword,
                password: values.newPassword
            });
            if (response.status === 200) {
                toast.success('Password changed successfully');
                localStorage.removeItem('customer_token');
                localStorage.removeItem("profileImage");
                window.location.href = '/';
                resetForm();
            }
        } catch (error: any) {
            console.error('Error changing password:', error);
            toast.error(error.response.data.message || 'Failed to change password');
        }
    };

    return (
        <DashboardLayout>
            <div className=" mx-auto px-4 py-10">
                <Formik
                    initialValues={{
                        currentPassword: '',
                        newPassword: '',
                        confirmPassword: '',
                    }}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    {({ isSubmitting }) => (
                        <Form className="space-y-6 flex flex-col ">
                            <div className="space-y-4 w-[50%]">
                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">
                                        Old Password
                                    </label>

                                    <div className="relative">
                                        <Field
                                            type={showCurrent ? "text" : "password"}
                                            name="currentPassword"
                                            placeholder="Old Password"
                                            className="w-full p-3 border rounded-lg border-gray-300 outline-none pr-12 text-gray-900 placeholder:text-gray-500"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowCurrent(!showCurrent)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                                        >
                                            {showCurrent ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </button>
                                    </div>

                                    <ErrorMessage
                                        name="currentPassword"
                                        component="div"
                                        className="text-red-500 text-sm mt-1"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">
                                        New Password
                                    </label>

                                    <div className="relative">
                                        <Field
                                            type={showNew ? "text" : "password"}
                                            name="newPassword"
                                            placeholder="New Password"
                                            className="w-full p-3 border rounded-lg border-gray-300 outline-none pr-12 text-gray-900 placeholder:text-gray-500"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowNew(!showNew)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                                        >
                                            {showNew ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </button>
                                    </div>

                                    <ErrorMessage
                                        name="newPassword"
                                        component="div"
                                        className="text-red-500 text-sm mt-1"
                                    />
                                </div>


                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">
                                        Confirm Password
                                    </label>

                                    <div className="relative">
                                        <Field
                                            type={showConfirm ? "text" : "password"}
                                            name="confirmPassword"
                                            placeholder="Confirm Password"
                                            className="w-full p-3 border rounded-lg border-gray-300 outline-none pr-12 text-gray-900 placeholder:text-gray-500"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowConfirm(!showConfirm)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                                        >
                                            {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </button>
                                    </div>

                                    <ErrorMessage
                                        name="confirmPassword"
                                        component="div"
                                        className="text-red-500 text-sm mt-1"
                                    />
                                </div>

                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-[50%] cursor-pointer text-white bg-orange-500 hover:bg-orange-600 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
                            >
                                {isSubmitting ? 'Changing...' : 'Change Password'}
                            </button>
                        </Form>
                    )}
                </Formik>
            </div>
        </DashboardLayout>
    );
};
