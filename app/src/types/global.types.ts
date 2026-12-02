

export type LANGUAGE_TYPE = "Nepal" | "China";



export interface BANNER_TYPE {
    _id: string;
    name: string;
    image: string;
    mobile: string;
}

export interface SUB_SUB_CATEGORY_TYPE {
    _id: string;
    name: string;
    slug: string;
}

export interface SUB_CATEGORY_TYPE {
    _id: string;
    name: string;
    slug: string;
    subSubCategories: SUB_SUB_CATEGORY_TYPE[];
}

export interface CATEGORY_TYPE {
    _id: string;
    name: string;
    slug: string;
    subCategories: SUB_CATEGORY_TYPE[];
}


export interface PRODUCT_TYPE {
    id: string;
    name: string;
    price: number;
    image: string;
}


export interface IResponsePagination {
    total: number;
    page: number;
    limit: number;
    pages: number
}


export interface IBase {
    _id: string;
    isActive: boolean;
    isDeleted: boolean;
    createdBy: string;
    updatedBy: string;
}

export interface ICategoryResp {
    data: ICategory[]
    pagination: IResponsePagination
}
export interface ICategory {
    _id: string;
    organization: string;
    name: string;
    details: string;
    logo?: string;
    slug?: string;
    parentCategory: string;
    isActive: boolean;
    isDeleted: boolean;
    createdBy: string;
    updatedBy: string;
}



export interface ICartItem {
    _id: string;
    product: IProduct;
    size: string;
    color: string;
    quantity: number;
    purchaseRate: number;
    totalAmount: number;
}

export interface ICartData {
    _id: string;
    user: string;
    productList: ICartItem[];
    totalAmount: number;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface IProduct extends IBase {
    _id: string;
    category: ICategory;
    brand: IBrand;
    differenciator: string;
    productName: string;
    productCode: string;
    barcode?: string;
    unitOfMeasure: string;
    visitCount?: number;
    minimumOrderQuantity: number;
    mrpRate: number;
    totalSold: number;
    details: string;
    images: IImages[];
    specifications: IProductSpecification[];
    slug?: string;
    size?: string;
    color?: string;
    offer?: number;
    priceAfterOffer?: number;
    stockCount: number;
    rating?: number;
    createdAt?: string;
}


export interface IImages {
    code: string;
    image: string;
    sizesAvailable?: string[];
}

export interface IProductSpecification {
    key: string;
    value: string;
    unit: string;
}

export interface IBrandResponse {
    brands: IBrand[],
    pagination: IResponsePagination
}


export interface IBrand {
    _id: string;
    name: string;
    logo: string;
    isActive: boolean;
    isDeleted: boolean;
    createdBy: string;
    updatedBy: string;
}



export interface IBanner {
    _id: string;
    title: string;
    content: string;
    imageUrl?: string;
}

export type UserRole = "SUPERADMIN" | "ADMIN" | "MANUFACTURER" | "WHOLESALER" | "RETAILER" | "CUSTOMER";

export interface IOrganization {
    organizationName: string;
    address: string;
    owner: string;
    contactNo: string;
    email: string;
    website: string;
    organizationLogo: string;
    responseTime: string;
    organizationType: string;
    yearOfExperience: number;
    yearFounded: string;
    totalStaff: number;
    PAN: string;
    establishedDate: string;
}

export interface IUser extends IBase {
    email: string;
    password?: string;
    phone?: number;
    userId?: string;
    role: UserRole;
    FCMToken?: string;
    isFeatured?: boolean;
    commonInfo?: ICommonInfo;
    financialInfo?: IFinancialInfo;
    identityInformation?: IIdentityInfo;
    organization?: IOrganization;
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

export interface IFinancialInfo {
    clientType?: string;
    taxType?: string;
    taxNo?: string;
    salary?: number;
    accountDetails?: IBankInfo;
}

export interface IBankInfo {
    bankName?: string;
    branchName?: string;
    accountNumber?: string;
    accountHolderName?: string;
    IFSCCode?: string;
}


export interface IDocument {
    documentType?: string;
    documentNumber?: string;
    documentImages?: string[];
}

export interface IIdentityInfo {
    primaryIdNo?: string;
    profileImage?: string;
    identityDocuments?: IDocument[];
}




export interface IOrder extends IBase {
    organization: IOrganization;
    product: IProduct;
    reviewerRating?: number;
    comment: string;
    user: IUser;
    size: string;
    color: string;
    quantity: number;
    mrpRate: number;
    deliveryStatus: "PENDING" | "SHIPPED" | "DELIVERED" | "CANCELLED" | "RETURNED";
    createdAt: string;
}


