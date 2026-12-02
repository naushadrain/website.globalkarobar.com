"use client"

import { FETCHER } from "@/app/server-action/api";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ICategory } from "../../../types/global.types";
import { Sidebar } from "./CategorySidebar";
import { ProductGrid } from "./ProductGrid";




export const CategoryIndexPage = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [activeCategory, setActiveCategory] = useState('1');
    const [products, setProducts] = useState([]);
    const [category, setCategory] = useState<ICategory[] | null>([]);
    const [loading, setLoading] = useState(true);

    const { slug } = useParams();
    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);

                const catRes = await FETCHER<any>("category");
                const prodRes = await FETCHER<any>(`productbycatslug/${slug}`);

                setCategory(catRes?.data?.data || []);
                setProducts(prodRes?.data?.products || []);
            } catch (error) {
                console.error("Category products fetch failed:", error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [slug]);


    return (
        <div className="bg-gray-50 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex">
                <Sidebar
                    categories={category || []}
                    isOpen={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                    onCategoryClick={setActiveCategory}
                    activeCategory={activeCategory}
                />

                <main className="flex-1 min-w-0 p-4">
                    <h1 className="text-3xl font-bold text-gray-800">All Products</h1>
                    <div className="p-4 lg:p-6">
                        <ProductGrid
                            products={products}
                            viewMode={viewMode}
                            loading={loading}
                        />

                    </div>
                </main>
            </div>
        </div>
    )
}