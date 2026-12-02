import { IProduct } from "../types/global.types";


export interface IReview{
    _id: string;
    product: IProduct;
    reviewerRating: number;
    comment: string;
}