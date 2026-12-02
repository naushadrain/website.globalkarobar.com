import type { Metadata } from "next";
import { Poppins } from 'next/font/google';

import ClientLayout from "./clientLayout";
import "./globals.css";

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
});


export const metadata: Metadata = {
  title: "Global Karobar - B2B E-commerce",
  description: "Global Karobar is a leading B2B e-commerce platform connecting businesses worldwide for seamless trade and commerce.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning
        className={`${poppins.variable} font-sans bg-blue-500 text-gray-900`}
      >
        {/* <head>
          <script src="https://khalti.com/static/khalti-checkout.js"></script>
        </head> */}
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
