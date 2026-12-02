

export type ButtonVariant = 'primary' | 'secondary';

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

// export Interfaces matching your schema
export interface IBankInfo {
  bankName?: string;
  branchName?: string;
  accountNumber?: string;
  accountHolderName?: string;
  IFSCCode?: string;
}

export interface IFinancialInfo {
  clientType?: string;
  taxType?: string;
  taxNo?: string;
  salary?: number;
  accountDetails?: IBankInfo;
}

export interface ICommonInfo {
  personalInfo?: {
    fullName?: string;
    dob?: string;
    nationality?: string;
    gender?: number;
  };
  contactInfo?: {
    shippingAddress?: {
      contactNo?: string;
      address?: string;
      city?: string;
      state?: string;
      zip?: number;
      coordinates?: [number, number];
    };
    residenceAddress?: {
      contactNo?: string;
      address?: string;
      city?: string;
      state?: string;
      zip?: number;
      coordinates?: [number, number];
    };
  };
}



export interface IVendorFormData {
  email: string;
  password: string;
  confirmPassword: string;
  phone?: string;
  commonInfo?: ICommonInfo;
  financialInfo?: IFinancialInfo;
  organizationInformation?: IOrganization;
  termsAccepted: boolean;
}

export interface IOrganization {
  businessName?: string;
  businessType?: string;
  businessAddress?: string;
  city?: string;
  description?: string;
}