
'use client';

import { Toaster } from "react-hot-toast";
import { CartProvider } from "./src/context/CartContext";
import { useState } from "react";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'


export default function Providers({ children }: { children: React.ReactNode }) {
    const [queryClient] = useState(() => new QueryClient());

    return (
        <QueryClientProvider client={queryClient}>
            <CartProvider>
                {children}
                <Toaster />
            </CartProvider>;
        </QueryClientProvider>
    )
}