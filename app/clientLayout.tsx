

"use client";

import Navbar from "./src/components/UI/Navbar/Navbar";
import Footer from "./src/components/UI/Footer";
import Providers from "./Providers";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    return (
        <Providers>
            <Navbar />
            {children}
            <Footer />
        </Providers>
    );
}
