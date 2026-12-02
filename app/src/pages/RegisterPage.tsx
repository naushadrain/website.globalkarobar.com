"use client"

import axios from 'axios';
import { Formik } from 'formik';
import { Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { BACKEND_URL } from '../constant/constant';
import { Button, PersonalInfo, BusinessInfo } from './Components/UIComponent';
import * as Yup from 'yup';

const CombinedRegisterSchema = Yup.object().shape({
  fullName: Yup.string().required('Full name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  phone: Yup.string()
    .matches(/^(?:\+977[-\s]?)?9\d{9}$/, 'Enter a valid phone number (e.g. 98XXXXXXXX)')
    .required('Phone is required'),
  password: Yup
    .string()
    .min(8, 'Password must be at least 8 characters')
    .matches(/[a-z]/, 'Must contain at least one lowercase letter')
    .matches(/[A-Z]/, 'Must contain at least one uppercase letter')
    .matches(/[0-9]/, 'Must contain at least one number')
    .matches(/[!@#$%^&*(),.?":{}|<>]/, 'Must contain at least one special character')
    .required('Password is required'),
  businessName: Yup.string().required('Business name is required'),
  businessType: Yup.string().required('Business type is required'),
});

export default function VendorRegisterPage() {
  const initialValues = {
    fullName: '',
    email: '',
    phone: '',
    password: '',
    businessName: '',
    businessType: '',
  };

  const handleSubmit = async (values: any) => {
    const payload = {
      email: values.email,
      password: values.password,
      phone: values.phone,
      role: values.businessType,
      commonInfo: {
        personalInfo: {
          fullName: values.fullName,
        },
      },
      organizationInformation: {
        organizationName: values.businessName,
        organizationType: values.businessType,
      }
    }
    try {
      const response = await axios.post(
        `${BACKEND_URL}/signup`,
        payload
      );
      const data = response.data;
      if (data.success) {
        toast.success('Registration successful! Please log in.');
        window.location.href = '/login';
      }
    } catch (error: any) {
      console.error('Error during registration:', error);
      toast.error(error?.response?.data?.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-gray-100 p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-gray-50 rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Vendor/Buyer Registration</h1>
            <p className="text-gray-500 text-sm">Create your vendor account to start selling</p>
          </div>

          <Formik
            initialValues={initialValues}
            validationSchema={CombinedRegisterSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting, handleSubmit: formikSubmit }) => (
              <div className="space-y-8">

                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Business Details</h2>
                  <BusinessInfo />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Personal Information</h2>
                  <PersonalInfo />
                </div>

                <div className="flex justify-end mt-8">
                  <Button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => formikSubmit()}
                  >
                    Complete Registration
                    <Check size={20} />
                  </Button>
                </div>
              </div>
            )}
          </Formik>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <a href="/login" className="text-blue-600 hover:text-blue-700 font-medium">
                Login here
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}