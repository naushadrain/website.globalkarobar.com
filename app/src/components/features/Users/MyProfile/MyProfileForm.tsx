'use client';
import { Form, Formik } from 'formik';
import { Input, Select } from '../MyAddresses/MyAddressForm';
import { ProfileImageUpload } from './ProfileImageUpload';

export type ProfileFormValues = {
  fullName: string;
  phone: number;
  profileImage: string;
  shipping: {
    contactNo: string;
    state: string;
    city: string;
    zip: string;
    address: string;
  };
};

export default function MyProfileForm({
  userData,
  onSave,
  onCancel,
}: {
  userData: any;
  onSave: (data: ProfileFormValues) => void;
  onCancel: () => void;
}) {
  return (
    <Formik
      enableReinitialize
      initialValues={{
        fullName: userData.fullName || '',
        phone: userData.phone || 0,
        profileImage: userData.profileImage || '',
        shipping: {
          contactNo: userData?.addresses?.shippingAddress?.contactNo || '',
          state: userData?.addresses?.shippingAddress?.state || '',
          city: userData?.addresses?.shippingAddress?.city || '',
          zip: userData?.addresses?.shippingAddress?.zip || '',
          address: userData?.addresses?.shippingAddress?.address || '',
        },
      }}
      onSubmit={(values) => onSave(values)}
    >
      {({ isSubmitting }) => (
        <Form className="space-y-6">
          <ProfileImageUpload />

          <div className="grid grid-cols-2 gap-2">
            <Input
              label="Full Name"
              name="fullName"
              placeholder="Enter your full name"
            />

            <Input
              label="Phone"
              name="phone"
              placeholder="98********"
            />

            <Select label="State" name="shipping.state" />

            <Input label="City" name="shipping.city" placeholder="Enter City" />

            <Input label="ZIP" name="shipping.zip" placeholder="Enter ZIP" />

            <Input
              label="Address"
              name="shipping.address"
              placeholder="Enter Address"
            />
          </div>

          <div className="flex justify-end space-x-4 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 border border-gray-400 rounded-md text-gray-800"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="cursor-pointer px-4 py-2 bg-orange-500 text-gray-900 font-medium rounded-md"
            >
              {isSubmitting ? 'Saving...' : 'Save'}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
