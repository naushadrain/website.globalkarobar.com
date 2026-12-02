

"use client";

import { ICategory } from "@/app/src/types/global.types";
import { usePathname } from "next/navigation";
import { SidebarWrapper } from "./SidebarWrapper";
import { CategorySlider } from "./CategorySlider";

interface CategoryLayoutClientProps {
    categories: ICategory[];
    children: React.ReactNode;
}

export function CategoryLayoutClient({
    categories,
    children,
}: CategoryLayoutClientProps) {
    const pathname = usePathname();
    
    // Check if we're on the exact /category route (not /category/[slug])
    const isMainCategoryRoute = pathname === "/category";

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 py-4 lg:py-6">
                    {/* Desktop Sidebar - Hidden on mobile and on main /category route */}
                    {!isMainCategoryRoute && (
                        <aside className="hidden lg:block lg:w-64 xl:w-72 shrink-0">
                            <div className="sticky top-4">
                                <SidebarWrapper categories={categories} />
                            </div>
                        </aside>
                    )}

                    {/* Mobile Category Slider - Only visible on mobile and not on main /category route */}
                    {!isMainCategoryRoute && (
                        <div className="lg:hidden">
                            <CategorySlider categories={categories} />
                        </div>
                    )}

                    {/* Main Content */}
                    <main
                        className={`flex-1 min-w-0 overflow-hidden ${
                            isMainCategoryRoute ? "w-full" : ""
                        }`}
                    >
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}