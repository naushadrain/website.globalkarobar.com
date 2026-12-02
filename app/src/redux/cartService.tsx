import { privateRequest } from "../../server-action/request";

export interface ICartItem {
    product: string;
    quantity: number;
    size?: string;
    color?: string;
    purchaseRate: number;
    totalAmount: number;
}

export interface ICartPayload {
    user: string;
    productList: ICartItem[];
}

export interface AddToCartParams {
    productId: string;
    quantity: number;
    size?: string;
    color?: string;
    purchaseRate: number;
}

class CartService {

    async getCart(): Promise<ICartPayload | null> {
        try {
            const response = await privateRequest.get(`cart`);
            return response?.data?.data?.purchaserequests
        } catch (error) {
            console.error("Failed to fetch cart:", error);
            throw error;
        }
    }

    // Add item to cart
    async addToCart(params: AddToCartParams): Promise<ICartPayload> {
        try {
            const { productId, quantity, size, color, purchaseRate } = params;
            const totalAmount = purchaseRate * quantity;

            const payload: ICartItem = {
                product: productId,
                quantity,
                size,
                color,
                purchaseRate,
                totalAmount,
            };
            const response = await privateRequest.post(`cart`, payload);
            return response.data;
        } catch (error) {
            console.error("Failed to add to cart:", error);
            throw error;
        }
    }

    // Update cart item quantity
    async updateQuantity(
        productId: string,
        quantity: number,
        purchaseRate: number,
        size?: string,
        color?: string
    ): Promise<ICartPayload> {
        try {
            const totalAmount = purchaseRate * quantity;

            const payload: ICartItem = {
                product: productId,
                quantity,
                size,
                color,
                purchaseRate,
                totalAmount,
            };
            const response = await privateRequest.patch(`cart`, payload);
            return response.data;
        } catch (error) {
            console.error("Failed to update cart:", error);
            throw error;
        }
    }

    // Remove item from cart
    async removeFromCart(
        productId: string,
        size?: string,
        color?: string
    ): Promise<ICartPayload> {
        try {
            const response = await privateRequest.delete(`cart`, {
                data: {
                    product: productId,
                    size,
                    color,
                },
            })
            return response.data;
        } catch (error) {
            console.error("Failed to remove from cart:", error);
            throw error;
        }
    }

    // Clear entire cart
    async clearCart(): Promise<void> {
        try {
            await privateRequest.delete(`cart`);
        } catch (error) {
            console.error("Failed to clear cart:", error);
            throw error;
        }
    }
}

export const cartService = new CartService();