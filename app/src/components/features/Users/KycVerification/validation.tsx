import * as Yup from "yup";

export const kycSchema = Yup.object({
  fullName: Yup.string().required("Full name is required"),
  dob: Yup.string().required("Date of birth is required"),
  gender: Yup.string().required("Gender is required"),
  nationality: Yup.string().required("Nationality is required"),

  phone: Yup.string().required("Phone is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  address: Yup.string().required("Address is required"),
  city: Yup.string().required("City is required"),

  taxType: Yup.string().required("Tax type is required"),
  taxNo: Yup.string().required("Tax number is required"),
  bankName: Yup.string().required("Bank name is required"),
  accountNumber: Yup.string().required("Account number is required"),
  IFSCCode: Yup.string().required("IFSC code is required"),

  primaryIdNo: Yup.string().required("Primary ID is required"),
});
