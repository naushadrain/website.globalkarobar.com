// 'use client';

// import { ChevronDown, ChevronRight, Grid, List } from 'lucide-react';
// import Image from 'next/image';
// import { useState } from 'react';
// import toast from 'react-hot-toast';
// import { useDispatch } from 'react-redux';
// import { SAMPLE_CATEGORIES } from '../../../data/category.data';
// import { FEATURED_PRODUCT } from '../../../data/product.data';
// import { addToCart } from '../../../redux/cartSlice';
// import { AppDispatch } from '@/app/src/redux/store';


// type IdMap = Record<string, boolean>;


// export default function CategoryPage() {
//     const [expandedCategories, setExpandedCategories] = useState<IdMap>({});
//     const [expandedSubCategories, setExpandedSubCategories] = useState<IdMap>({});
//     const [selectedCategory, setSelectedCategory] = useState(null);
//     const [viewMode, setViewMode] = useState('grid');
//     const [sidebarOpen, setSidebarOpen] = useState(true);
//     const dispatch = useDispatch<AppDispatch>();

//     const toggleCategory = (catId: any) => {
//         setExpandedCategories(prev => ({
//             ...prev,
//             [catId]: !prev[catId]
//         }));
//     };

//     const toggleSubCategory = (subCatId: string) => {
//         setExpandedSubCategories(prev => ({
//             ...prev,
//             [subCatId]: !prev[subCatId],
//         }));
//     };

//     const selectCategory = (categoryId: any) => {
//         setSelectedCategory(categoryId);
//     };

//     const currentProducts:any = selectedCategory ? (FEATURED_PRODUCT[selectedCategory] || []) : []


//     const handleAddToCart = (product: any) => {
//         dispatch(addToCart(product));
//         toast.success("Added to cart!");
//         console.log(`Added to cart: ${product.name}`);
//     }
//     return (
//         <div className="flex h-screen bg-gray-50">
//             {/* Sidebar */}
//             <aside
//                 className={`${sidebarOpen ? 'w-80' : 'w-0'
//                     } transition-all duration-300 bg-white border-r border-gray-200 overflow-hidden`}
//             >
//                 <div className="p-4 border-b border-gray-200">
//                     <h2 className="text-xl font-bold text-gray-800">Categories</h2>
//                 </div>

//                 <nav className="p-4 overflow-y-auto h-[calc(100vh-73px)]">
//                     {SAMPLE_CATEGORIES.map(category => (
//                         <div key={category._id} className="mb-2">
//                             {/* Main Category */}
//                             <button
//                                 onClick={() => toggleCategory(category._id)}
//                                 className="w-full flex items-center justify-between p-3 hover:bg-gray-100 rounded-lg transition-colors text-left"
//                             >
//                                 <span className="font-semibold text-gray-800">{category.name}</span>
//                                 {expandedCategories && expandedCategories[category._id] ? (
//                                     <ChevronDown className="w-5 h-5 text-gray-600" />
//                                 ) : (
//                                     <ChevronRight className="w-5 h-5 text-gray-600" />
//                                 )}
//                             </button>

//                             {/* Sub Categories */}
//                             {expandedCategories && expandedCategories[category._id] && (
//                                 <div className="ml-4 mt-1">
//                                     {category.subCategories.map(subCat => (
//                                         <div key={subCat._id} className="mb-1">
//                                             <button
//                                                 onClick={() => toggleSubCategory(subCat._id)}
//                                                 className="w-full flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg transition-colors text-left"
//                                             >
//                                                 <span className="text-gray-700">{subCat.name}</span>
//                                                 {expandedSubCategories && expandedSubCategories[subCat._id] ? (
//                                                     <ChevronDown className="w-4 h-4 text-gray-500" />
//                                                 ) : (
//                                                     <ChevronRight className="w-4 h-4 text-gray-500" />
//                                                 )}
//                                             </button>

//                                             {/* Sub Sub Categories */}
//                                             {expandedSubCategories && expandedSubCategories[subCat._id] && (
//                                                 <div className="ml-4 mt-1">
//                                                     {subCat.subSubCategories.map(subSubCat => (
//                                                         <button
//                                                             key={subSubCat._id}
//                                                             onClick={() => selectCategory(subSubCat._id)}
//                                                             className={`w-full text-left p-2 rounded-lg transition-colors ${selectedCategory === subSubCat._id
//                                                                 ? 'bg-blue-50 text-blue-700 font-medium'
//                                                                 : 'text-gray-600 hover:bg-gray-50'
//                                                                 }`}
//                                                         >
//                                                             {subSubCat.name}
//                                                         </button>
//                                                     ))}
//                                                 </div>
//                                             )}
//                                         </div>
//                                     ))}
//                                 </div>
//                             )}
//                         </div>
//                     ))}
//                 </nav>
//             </aside>

//             {/* Main Content */}
//             <main className="flex-1 overflow-y-auto">
//                 {/* Header */}
//                 <div className="bg-white border-b border-gray-200 p-4 sticky top-0 z-10">
//                     <div className="flex items-center justify-between">
//                         <div className="flex items-center gap-4">
//                             <button
//                                 onClick={() => setSidebarOpen(!sidebarOpen)}
//                                 className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
//                             >
//                                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//                                 </svg>
//                             </button>
//                             <h1 className="text-2xl font-bold text-gray-800">
//                                 {selectedCategory
//                                     ? `Products (${currentProducts.length})`
//                                     : 'All Products'}
//                             </h1>
//                         </div>

//                         <div className="flex gap-2">
//                             <button
//                                 onClick={() => setViewMode('grid')}
//                                 className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'
//                                     }`}
//                             >
//                                 <Grid className="w-5 h-5" />
//                             </button>
//                             <button
//                                 onClick={() => setViewMode('list')}
//                                 className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'
//                                     }`}
//                             >
//                                 <List className="w-5 h-5" />
//                             </button>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Products Grid/List */}
//                 <div className="p-6">
//                     {FEATURED_PRODUCT.length === 0 ? (
//                         <div className="text-center py-16">
//                             <p className="text-gray-500 text-lg">Select a category to view products</p>
//                         </div>
//                     ) : (
//                         <div
//                             className={
//                                 viewMode === 'grid'
//                                     ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
//                                     : 'flex flex-col gap-4'
//                             }
//                         >
//                             {FEATURED_PRODUCT.map(product => (
//                                 <div
//                                     key={product.id}
//                                     className={`bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow ${viewMode === 'list' ? 'flex' : ''
//                                         }`}
//                                 >
//                                     <div
//                                         className={`bg-gray-100 flex items-center justify-center ${viewMode === 'list' ? 'w-32 h-32' : 'h-48'
//                                             }`}
//                                     >
//                                         <Image
//                                             width={200}
//                                             height={200}
//                                             src={product.image}
//                                             alt={product.name}
//                                             className="w-full h-full object-cover"
//                                         />
//                                     </div>
//                                     <div className={`p-4 ${viewMode === 'list' ? 'flex-1 flex items-center justify-between' : ''}`}>
//                                         <div>
//                                             <h3 className="font-semibold text-gray-800 mb-1">{product.name}</h3>
//                                             <p className="text-2xl font-bold text-[#0e74bc]">${product.price}</p>
//                                         </div>
//                                         <button
//                                             onClick={() => handleAddToCart(product)}

//                                             className={` cursor-pointer bg-[#0e74bc] text-white px-4 py-2 rounded-lg hover:bg-blue-900 transition-colors ${viewMode === 'list' ? '' : 'w-full mt-3'
//                                                 }`}>
//                                             Add to Cart
//                                         </button>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     )}
//                 </div>
//             </main>
//         </div>
//     );
// }