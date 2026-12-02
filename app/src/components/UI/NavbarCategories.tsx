"use client"
import { BANNER_TYPE, CATEGORY_TYPE } from '../../types/global.types'
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState, useEffect } from 'react'

const CategoriesAndBanner = ({ banners, categories = [] }: { banners: BANNER_TYPE[], categories: CATEGORY_TYPE[] }) => {
    const [open, setOpen] = useState(false)
    const [currentSlide, setCurrentSlide] = useState(0)
    const [hoveredCategory, setHoveredCategory] = useState<string | null>(null)


    useEffect(() => {
        if (!banners || banners.length <= 1) return

        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % banners.length)
        }, 5000)

        return () => clearInterval(interval)
    }, [banners])

    const nextSlide = () => {
        if (banners && banners.length > 0) {
            setCurrentSlide((prev) => (prev + 1) % banners.length)
        }
    }

    const prevSlide = () => {
        if (banners && banners.length > 0) {
            setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length)
        }
    }

    const goToSlide = (index: number) => {
        setCurrentSlide(index)
    }


    return (
        <div className=' bg-gray-50'>
            {/* Mobile Categories Button */}
            <div className='lg:hidden px-4 py-3'>
                <button
                    onClick={() => setOpen(!open)}
                    className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow"
                >
                    <span className="font-medium text-gray-700">Browse Categories</span>
                    <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
                </button>
            </div>

            {/* Mobile Categories Dropdown */}
            <div className={`lg:hidden mx-4 mb-4 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden transition-all duration-300 ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                <div className="max-h-80 overflow-y-auto">
                    {categories.map((category) => (
                        <div key={category._id} className="border-b border-gray-100 last:border-b-0">
                            <div className={`px-4 py-3 font-medium flex items-center gap-3`}>
                                <span className="text-lg">
                                    {/* <Image
                                        src={`${category.image}`}
                                        width={40}
                                        height={40}
                                        alt={category.name}
                                        className="w-10 h-10 object-cover rounded-full"
                                    /> */}
                                </span>
                                <Link href={`/products/category/${category.slug}`}>
                                    {category.name}
                                </Link>

                            </div>

                            {/* Subcategories */}
                            {category.subCategories?.map((subCat) => (
                                <div key={subCat._id} className="bg-gray-50">
                                    <div className="px-6 py-2 font-medium text-sm text-gray-700 border-b border-gray-200">
                                        <Link href={`/products/category/subcategory/${subCat.slug}`}>
                                            {subCat.name}
                                        </Link>

                                    </div>
                                    <div className="px-8 py-2 space-y-1">
                                        {subCat.subSubCategories?.map((subSubCat) => (
                                            <div key={subSubCat._id} className="text-sm text-gray-600 hover:text-[#0e74bc] cursor-pointer py-1">
                                                <Link href={`/products/category/subcategory/subsubcategory/${subSubCat.slug}`}>
                                                    {subSubCat.name}
                                                </Link>

                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ))}

                </div>
            </div>

            <div className='max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8'>
                <div className='grid lg:grid-cols-[280px_1fr] gap-6'>
                    {/* Categories Sidebar - Desktop */}
                    <div className='hidden lg:block relative'>
                        <div className="bg-white rounded-lg shadow-lg border border-gray-200 ">
                            <div className="bg-[#0e74bc] text-white px-4 py-3">
                                <h2 className="font-semibold text-lg">All Categories</h2>
                            </div>
                            <div className="relative">
                                {categories.map((category) => (
                                    <div
                                        key={category._id}
                                        className="relative group"
                                        onMouseEnter={() => setHoveredCategory(category._id)}
                                        onMouseLeave={() => setHoveredCategory(null)}
                                    >
                                        <div className={`px-4 py-3 flex items-center gap-3 cursor-pointer transition-all duration-200 border-b border-gray-100 last:border-b-0 ${hoveredCategory === category._id ? 'bg-gray-50' : 'hover:bg-gray-50'}`}>
                                            <span className="text-lg">
                                                {/* <Image
                                                    src={`${category.image}`}
                                                    width={40}
                                                    height={40}
                                                    alt={category.name}
                                                    className="w-10 h-10 object-cover rounded-full"
                                                /> */}
                                            </span>
                                            <Link href={`/products/category/${category.slug}`}>
                                                {category.name}
                                            </Link>
                                            <ChevronRight className="w-4 h-4 text-gray-400 ml-auto" />
                                        </div>

                                        {/* Mega Menu Dropdown */}
                                        <div className={`absolute left-full top-0 w-[800px] bg-white border border-gray-200 rounded-lg shadow-2xl z-50 ml-2 transition-all duration-300 transform ${hoveredCategory === category._id ? 'opacity-100 translate-x-0 visible' : 'opacity-0 -translate-x-4 invisible'}`}>
                                            <div className="p-6">
                                                <div className="mb-4">
                                                    <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                                                        <span className="text-2xl">
                                                            {/* <Image
                                                                src={`${category.image}`}
                                                                width={40}
                                                                height={40}
                                                                alt={category.name}
                                                                className="w-10 h-10 object-cover rounded-full"
                                                            /> */}
                                                        </span>
                                                        <Link href={`/products/category/${category.slug}`}>
                                                            {category.name}
                                                        </Link>
                                                    </h3>
                                                </div>

                                                <div className="grid grid-cols-3 gap-6">
                                                    {category.subCategories?.map((subCat) => (
                                                        <div key={subCat._id} className="space-y-3">
                                                            <h4 className="font-semibold text-gray-800 text-sm border-b border-gray-200 pb-2">
                                                                <Link href={`/products/category/subcategory/${subCat.slug}`}>
                                                                    {subCat.name}
                                                                </Link>
                                                            </h4>
                                                            <div className="space-y-2">
                                                                {subCat.subSubCategories?.map((subSubCat) => (
                                                                    <div
                                                                        key={subSubCat._id}
                                                                        className="text-sm text-gray-600 hover:text-[#0e74bc] cursor-pointer transition-colors duration-200 hover:translate-x-1 transform"
                                                                    >
                                                                        <Link href={`/products/category/subcategory/subsubcategory/${subSubCat.slug}`}>
                                                                            {subSubCat.name}
                                                                        </Link>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Decorative elements */}
                                            <div className="absolute top-4 right-4 opacity-10">
                                                <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full"></div>
                                            </div>
                                            <div className="absolute bottom-4 right-8 opacity-5">
                                                <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full"></div>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                            </div>
                        </div>
                    </div>

                    {/* Banner Slider */}
                    <div className='relative'>
                        <div className="w-full h-[400px] relative overflow-hidden rounded-xl shadow-lg">
                            {banners && banners.length > 0 ? (
                                <>
                                    {/* Slider Container */}
                                    <div
                                        className="flex transition-transform duration-500 ease-in-out h-full"
                                        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                                    >
                                        {banners.map((banner, index) => (
                                            <div key={index} className="w-full h-full flex-shrink-0 relative">
                                                <Image
                                                    width={500}
                                                    height={500}
                                                    src={`${banner?.mobile || banner?.image}`}
                                                    className="w-full h-full object-cover md:hidden"
                                                    alt={banner?.name || `Banner ${index + 1}`}
                                                />
                                                <Image
                                                    width={500}
                                                    height={500}
                                                    src={`${banner?.image}`}
                                                    className="w-full h-full object-cover hidden md:block"
                                                    alt={banner?.name || `Banner ${index + 1}`}
                                                />
                                                <div className="absolute inset-0 bg-black/10"></div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Navigation Arrows */}
                                    {banners.length > 1 && (
                                        <>
                                            <button
                                                onClick={prevSlide}
                                                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 shadow-lg transition-all duration-200 z-10"
                                                aria-label="Previous slide"
                                            >
                                                <ChevronLeft className="w-6 h-6 text-gray-800" />
                                            </button>
                                            <button
                                                onClick={nextSlide}
                                                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 shadow-lg transition-all duration-200 z-10"
                                                aria-label="Next slide"
                                            >
                                                <ChevronRight className="w-6 h-6 text-gray-800" />
                                            </button>
                                        </>
                                    )}

                                    {/* Dots Indicator */}
                                    {banners.length > 1 && (
                                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
                                            {banners.map((_, index) => (
                                                <button
                                                    key={index}
                                                    onClick={() => goToSlide(index)}
                                                    className={`w-3 h-3 rounded-full transition-all duration-200 ${index === currentSlide
                                                        ? 'bg-white scale-110'
                                                        : 'bg-white bg-opacity-50 hover:bg-opacity-75'
                                                        }`}
                                                    aria-label={`Go to slide ${index + 1}`}
                                                />
                                            ))}
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="w-full h-full bg-linear-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                                    <div className="text-center text-white">
                                        <h2 className="text-3xl font-bold mb-2">Welcome to Our Store</h2>
                                        <p className="text-lg opacity-90">Discover amazing products at great prices</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CategoriesAndBanner