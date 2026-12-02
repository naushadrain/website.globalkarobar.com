// src/components/features/Categories/SidebarWrapper.tsx
"use client";

import { useState } from "react";
import { Sidebar } from "./CategorySidebar";
import { useParams } from "next/navigation";
import { ICategory } from "../../../types/global.types";
import { Menu } from "lucide-react";

export const SidebarWrapper = ({
    categories,
}: {
    categories: ICategory[];
}) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { slug } = useParams();

    const activeCategory = categories?.find(c => c.slug === slug)?._id || "";

    return (
        <>
            {/* Mobile Menu Button */}
            <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden fixed bottom-6 right-6 z-30 bg-orange-500 text-white p-4 rounded-full shadow-lg hover:bg-orange-600 active:bg-orange-700 transition-colors"
                aria-label="Open categories menu"
            >
                <Menu className="w-6 h-6" />
            </button>

            {/* Sidebar Component */}
            <Sidebar
                categories={categories}
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
                onCategoryClick={() => { }}
                activeCategory={activeCategory}
            />
        </>
    );
};