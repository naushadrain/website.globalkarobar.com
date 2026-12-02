import * as Yup from 'yup';


export const UserRegisterSchema = [
  Yup.object({
    fullName: Yup.string().required('Full name is required'),
    email: Yup.string().email('Invalid email').required('Email is required'),
    password: Yup.string().min(6, 'Minimum 6 characters').required('Password is required'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password')], 'Passwords must match')
      .required('Confirm password is required'),
  }),
  Yup.object({
    businessName: Yup.string().required('Business name is required'),
    businessType: Yup.string().required('Business type is required'),
    // businessAddress: Yup.string().required('Business address is required'),
    // city: Yup.string().required('City is required'),
  }),
];