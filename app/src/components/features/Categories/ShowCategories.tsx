import { CATEGORY_DATA } from '../../../data/category.data';
import Image from 'next/image';
import React from 'react';

export default function CategoryGrid() {
    return (
        <div className="bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-xl md:text-3xl font-bold text-blue-600 mb-8 border-b-2 border-[#0e74bc] inline-block pb-2">Categories</h1>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
                    {CATEGORY_DATA.map((category, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center group cursor-pointer"
                        >
                            {/* Image Circle with Hover Effect */}
                            <div className="relative mb-3">
                                <div className="w-24 h-24 rounded-full bg-white shadow-lg transform transition-all duration-300 group-hover:scale-110 group-hover:shadow-2xl group-hover:-translate-y-2 overflow-hidden border-4 border-white">
                                    <img
                                        src={category.image}
                                        alt={category.name}
                                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                    />
                                </div>

                                {/* Hover Ring Effect */}
                                <div className="absolute inset-0 rounded-full border-4 border-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-110"></div>
                            </div>

                            {/* Category Name */}
                            <p className="text-center text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors duration-300">
                                {category.name}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}