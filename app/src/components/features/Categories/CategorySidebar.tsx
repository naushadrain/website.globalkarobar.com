// src/components/features/Categories/CategorySidebar.tsx
import Image from "next/image";
import Link from "next/link";
import { ICategory } from "../../../types/global.types";
import { X } from "lucide-react";

export const Sidebar: React.FC<{
    categories: ICategory[];
    isOpen: boolean;
    onClose: () => void;
    onCategoryClick: (id: string) => void;
    activeCategory: string;
}> = ({ categories, isOpen, onClose, onCategoryClick, activeCategory }) => {
    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 lg:hidden transition-opacity"
                    onClick={onClose}
                    aria-hidden="true"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
                    fixed lg:sticky top-0 h-screen
                    w-72 bg-white border-r border-gray-200
                    overflow-y-auto z-50
                    transition-transform duration-300 ease-in-out
                    ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
                `}
            >
                <div className="p-4">
                    {/* Mobile Header */}
                    <div className="flex items-center justify-between mb-4 lg:hidden">
                        <h2 className="text-lg font-semibold text-gray-900">
                            Categories
                        </h2>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            aria-label="Close menu"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Desktop Title */}
                    <h2 className="text-lg font-semibold mb-4 hidden lg:block text-gray-900">
                        Categories
                    </h2>

                    <ul className="space-y-1">
                        {categories.map((category) => {
                            const isActive = activeCategory === category._id;

                            return (
                                <li key={category._id}>
                                    <Link href={`/category/${category.slug}`}>
                                        <button
                                            onClick={() => {
                                                onCategoryClick(category._id);
                                                onClose();
                                            }}
                                            className={`
                                                group w-full flex items-center gap-3
                                                px-3 py-2.5 rounded-lg text-sm
                                                transition-all duration-200
                                                ${isActive
                                                    ? "bg-orange-50 text-orange-600 font-medium"
                                                    : "text-gray-700 hover:bg-gray-50 active:bg-gray-100"
                                                }
                                            `}
                                        >
                                            {/* Category Image */}
                                            <div
                                                className={`
                                                    relative w-9 h-9 rounded-full
                                                    flex items-center justify-center
                                                    overflow-hidden border-2
                                                    transition-colors
                                                    ${isActive
                                                        ? "border-orange-400"
                                                        : "border-gray-200 group-hover:border-gray-300"
                                                    }
                                                `}
                                            >
                                                {category.logo ? (
                                                    <img
                                                        src={category.logo}
                                                        alt={category.name}
                                                        className="object-cover"
                                                    />
                                                ) : (
                                                    <span className="text-xs font-semibold text-gray-500">
                                                        {category.name.charAt(0).toUpperCase()}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Name */}
                                            <span className="flex-1 text-left truncate">
                                                {category.name}
                                            </span>

                                            {/* Active Indicator */}
                                            {isActive && (
                                                <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                                            )}
                                        </button>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </aside>
        </>
    );
};