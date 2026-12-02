'use client'

import { format } from "date-fns";
import { useState } from "react";
import DashboardLayout from "./DashboardLayout";

export const OrderHistory = () => {
    const [orderHistory, setOrderHistory] = useState<any[]>([]);
    const user = typeof window !== 'undefined' ? localStorage.getItem('user') : null;
    const userId = user ? JSON.parse(user).id : null;

    // useEffect(() => {
    //     const fetchOrderHistory = async () => {
    //         try {
    //             const response = await fetchPrivate(`/order/history/${userId}`);
    //             setOrderHistory(response || []);
    //         } catch (error) {
    //             console.error('Error fetching order history:', error);
    //         }
    //     };
    //     if (userId) fetchOrderHistory();
    // }, [userId]);

    return (
        <DashboardLayout>
            <div className="p-6">
                <h1 className="text-2xl font-bold mb-6">Order History</h1>
                {orderHistory.length === 0 ? (
                    <p className="text-gray-500">No orders found.</p>
                ) : (
                    <div className="space-y-6">
                        {orderHistory.map((order) => (
                            <div
                                key={order._id}
                                className="border rounded-lg p-4 shadow-sm bg-white"
                            >
                                <div className="mb-2">
                                    <p className="text-sm text-gray-600">Order ID: <span className="font-mono">{order._id}</span></p>
                                    <p className="text-sm text-gray-600">Date: {format(new Date(order.createdAt), 'PPP')}</p>
                                    <p className="text-sm text-gray-600">Total: NPR {order.totalAmount}</p>
                                    <p className="text-sm text-gray-600">Status: <span className="capitalize">{order?.status}</span></p>
                                </div>

                                <div className="mt-4">
                                    <h3 className="font-semibold mb-2">Items:</h3>
                                    <ul className="space-y-2">
                                        {order.items.map((item:any, index: number) => (
                                            <li key={index} className="flex items-center justify-between border p-2 rounded-md">
                                                <div>
                                                    <p className="font-medium">{item.product?.name || 'Product name'}</p>
                                                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                                </div>
                                                <div className="text-sm">NPR {item.price}</div>

                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="mt-4">
                                    <h3 className="font-semibold mb-2">Shipping Address:</h3>
                                    <p className="text-sm text-gray-600">{order.address?.fullName}</p>
                                    <p className="text-sm text-gray-600">{order.address?.phoneNumber}</p>
                                    <p className="text-sm text-gray-600">
                                        {order.address?.street},
                                        {order.address?.ward?.name},
                                        {order.address?.municipality?.name},
                                        {order.address?.district?.name},
                                        {order.address?.province?.name}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </DashboardLayout>
    )
}
