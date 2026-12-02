// "use client";

// import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
// import { cartService, AddToCartParams } from "./cartService";

// interface CartItem {
//   product: string;
//   quantity: number;
//   size?: string;
//   color?: string;
//   purchaseRate: number;
//   totalAmount: number;
//   // Client-side fields for display
//   name?: string;
//   image?: string;
// }

// interface CartState {
//   items: CartItem[];
//   userId: string | null;
//   loading: boolean;
//   error: string | null;
// }

// const initialState: CartState = {
//   items: [],
//   userId: null,
//   loading: false,
//   error: null,
// };

// // Async Thunks
// export const fetchCart = createAsyncThunk(
//   "cart/fetchCart",
//   async (_, { rejectWithValue }) => {
//     try {
//       const response = await cartService.getCart();
//       console.log(response, "response")
//       return response;
//     } catch (error: any) {
//       return rejectWithValue(error?.message || "Failed to fetch cart");
//     }
//   }
// );

// export const addToCartAsync = createAsyncThunk(
//   "cart/addToCart",
//   async (params: AddToCartParams & { name?: string; image?: string }, { rejectWithValue }) => {
//     try {
//       const response = await cartService.addToCart(params);
//       return { ...response, productName: params.name, productImage: params.image };
//     } catch (error: any) {
//       return rejectWithValue(error?.message || "Failed to add to cart");
//     }
//   }
// );

// export const updateQuantityAsync = createAsyncThunk(
//   "cart/updateQuantity",
//   async (
//     {
//       productId,
//       quantity,
//       purchaseRate,
//       size,
//       color,
//     }: {
//       productId: string;
//       quantity: number;
//       purchaseRate: number;
//       size?: string;
//       color?: string;
//     },
//     { rejectWithValue }
//   ) => {
//     try {
//       const response = await cartService.updateQuantity(
//         productId,
//         quantity,
//         purchaseRate,
//         size,
//         color
//       );
//       return response;
//     } catch (error: any) {
//       return rejectWithValue(error?.message || "Failed to update quantity");
//     }
//   }
// );

// export const removeFromCartAsync = createAsyncThunk(
//   "cart/removeFromCart",
//   async (
//     { productId, size, color }: { productId: string; size?: string; color?: string },
//     { rejectWithValue }
//   ) => {
//     try {
//       const response = await cartService.removeFromCart(productId, size, color);
//       return response;
//     } catch (error: any) {
//       return rejectWithValue(error?.message || "Failed to remove from cart");
//     }
//   }
// );

// export const clearCartAsync = createAsyncThunk(
//   "cart/clearCart",
//   async (_, { rejectWithValue }) => {
//     try {
//       await cartService.clearCart();
//       return;
//     } catch (error: any) {
//       return rejectWithValue(error?.message || "Failed to clear cart");
//     }
//   }
// );

// const cartSlice = createSlice({
//   name: "cart",
//   initialState,
//   reducers: {
//     setUserId: (state, action: PayloadAction<string>) => {
//       state.userId = action.payload;
//     },
//     clearError: (state) => {
//       state.error = null;
//     },
//   },
//   extraReducers: (builder) => {
//     // Fetch Cart
//     builder
//       .addCase(fetchCart.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchCart.fulfilled, (state, action) => {
//         state.loading = false;
//         if (action.payload) {
//           state.userId = action.payload.user;
//           state.items = action.payload.productList;
//         }
//       })
//       .addCase(fetchCart.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload as string;
//       });

//     // Add to Cart
//     builder
//       .addCase(addToCartAsync.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(addToCartAsync.fulfilled, (state, action) => {
//         state.loading = false;
//         if (action.payload) {
//           state.userId = action.payload.user;
//           state.items = action.payload.productList;
//         }
//       })
//       .addCase(addToCartAsync.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload as string;
//       });

//     // Update Quantity
//     builder
//       .addCase(updateQuantityAsync.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(updateQuantityAsync.fulfilled, (state, action) => {
//         state.loading = false;
//         if (action.payload) {
//           state.items = action.payload.productList;
//         }
//       })
//       .addCase(updateQuantityAsync.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload as string;
//       });

//     // Remove from Cart
//     builder
//       .addCase(removeFromCartAsync.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(removeFromCartAsync.fulfilled, (state, action) => {
//         state.loading = false;
//         if (action.payload) {
//           state.items = action.payload.productList;
//         }
//       })
//       .addCase(removeFromCartAsync.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload as string;
//       });

//     // Clear Cart
//     builder
//       .addCase(clearCartAsync.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(clearCartAsync.fulfilled, (state) => {
//         state.loading = false;
//         state.items = [];
//       })
//       .addCase(clearCartAsync.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload as string;
//       });
//   },
// });

// export const { setUserId, clearError } = cartSlice.actions;

// export default cartSlice.reducer;