"use client";

import Image from "next/image";
import Link from "next/link";

type Supplier = {
    id: number;
    name: string;
    category: string;
    location: string;
    rating: number;
    verified: boolean;
    products: number;
    logo: string;
};

const suppliers: Supplier[] = [
    {
        id: 1,
        name: "Global Industrial Supplies",
        category: "Electrical & Hardware",
        location: "Kathmandu, Nepal",
        rating: 4.7,
        verified: true,
        products: 320,
        logo: "/images/supplier1.jpg",
    },
    {
        id: 2,
        name: "Prime Textile Exporters",
        category: "Textiles & Apparel",
        location: "Pokhara, Nepal",
        rating: 4.5,
        verified: true,
        products: 210,
        logo: "/images/supplier2.png",
    },
    {
        id: 3,
        name: "AgroFresh Traders",
        category: "Agriculture & Food",
        location: "Chitwan, Nepal",
        rating: 4.3,
        verified: false,
        products: 140,
        logo: "/images/supplier3.jpg",

    },
    {
        id: 4,
        name: "TechParts Manufacturing",
        category: "Electronics Components",
        location: "Biratnagar, Nepal",
        rating: 4.8,
        verified: true,
        products: 410,
        logo: "/images/supplier4.jpg",
    },
];

export default function SupplierList() {
    return (
        <section className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-6 py-16">
                {/* Header */}
                <div className="flex items-end justify-between mb-12">
                    <div>
                        <h2 className="text-4xl font-bold text-gray-900">
                            Trusted Suppliers
                        </h2>
                        <p className="mt-3 text-lg text-gray-600">
                            Discover verified suppliers across multiple industries
                        </p>
                    </div>

                    <button className="hidden md:block text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                        View All Suppliers →
                    </button>
                </div>

                {/* Supplier Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {suppliers.map((supplier) => (
                        <div
                            key={supplier.id}
                            className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg hover:border-gray-300 transition-all duration-200"
                        >
                            {/* Logo */}
                            <div className="flex items-center justify-between mb-4">
                                <img
                                    src={`${supplier.logo}`}
                                    alt={supplier.name}
                                    className="object-contain h-12 w-12"
                                />

                                {supplier.verified && (
                                    <span className="text-xs bg-green-50 text-green-700 px-2.5 py-1 rounded-full font-medium border border-green-200">
                                        ✓ Verified
                                    </span>
                                )}
                            </div>

                            {/* Supplier Name */}
                            <h3 className="text-xl font-bold text-gray-900 leading-tight mb-3">
                                {supplier.name}
                            </h3>

                            {/* Info */}
                            <p className="mt-3 text-sm font-medium text-gray-700">
                                {supplier.category}
                            </p>
                            <p className="mt-1 text-sm text-gray-500 flex items-center gap-1">
                                <span>📍</span> {supplier.location}
                            </p>

                            {/* Stats */}
                            <div className="mt-5 pt-5 border-t border-gray-100 flex justify-between text-sm">
                                <span className="flex items-center gap-1 text-gray-700 font-medium">
                                    <span className="text-yellow-500">⭐</span> {supplier.rating}
                                </span>
                                <span className="text-gray-600">{supplier.products}+ Products</span>
                            </div>

                            {/* CTA */}
                           <Link
                                href={`/suppliers/${supplier.name.replace(/\s+/g, '-').toLowerCase()}`}
                           >
                            <button className="mt-5 w-full py-2.5 px-4 rounded-lg bg-gray-900 hover:bg-gray-800 text-white text-sm font-semibold transition-colors">
                                View Supplier
                            </button>
                            </Link>
                        </div>
                    ))}
                </div>

                {/* Mobile CTA */}
                <div className="mt-10 text-center md:hidden">
                    <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                        View All Suppliers →
                    </button>
                </div>
            </div>
        </section >
    );
}