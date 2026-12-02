// "use client";

// import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
// import { FETCHER } from "./server-action/api";
// import { CategorySlider } from "./src/components/features/Categories/CategorySlider";
// import FeatureProducts from "./src/components/features/Product/FeatureProducts";
// import MyProductCard from "./src/components/features/Product/MyProductCard";
// import BannerSlider from "./src/components/UI/BannerSection";
// import BannerSkeleton from "./src/components/UI/BannerSkeleton";
// import CategorySkeleton from "./src/components/UI/CategorySkeleton";
// import ProductSliderSkeleton from "./src/components/UI/ProductSliderSkeleton";
// import TopCategories from "./src/components/UI/TopCategories";

// const LIMIT = 20;

// export default function Home() {

//   /* ---------------- Banner ---------------- */

//   const { data: bannerData, isLoading: bannerLoading } = useQuery<any>({
//     queryKey: ["banner"],
//     queryFn: () => FETCHER("banner"),
//   });

//   /* ---------------- Categories ---------------- */

//   const { data: categoryData, isLoading: categoryLoading } = useQuery<any>({
//     queryKey: ["category"],
//     queryFn: () => FETCHER("category"),
//   });

//   /* ---------------- Offers ---------------- */

//   const { data: offerData } = useQuery<any>({
//     queryKey: ["offers"],
//     queryFn: () => FETCHER("product?differenciator=Offer&limit=20"),
//   });

//   /* ---------------- New Arrival ---------------- */

//   const { data: newArrivalData } = useQuery<any>({
//     queryKey: ["new-arrival"],
//     queryFn: () => FETCHER("product?differenciator=New Arrival&limit=6"),
//   });

//   /* ---------------- Best Seller ---------------- */

//   const { data: bestSellerData } = useQuery<any>({
//     queryKey: ["best-seller"],
//     queryFn: () => FETCHER("product?differenciator=Best Seller&limit=6"),
//   });

//   /* ---------------- Top Seller ---------------- */

//   const { data: topSellerData } = useQuery<any>({
//     queryKey: ["top-seller"],
//     queryFn: () => FETCHER("product?differenciator=Top Selling&limit=6"),
//   });

//   /* ---------------- Featured (Infinite) ---------------- */

// const {
//   data: featuredData,
//   fetchNextPage,
//   hasNextPage,
//   isFetchingNextPage,
//   isLoading: featuredLoading,
// } = useInfiniteQuery({
//   queryKey: ["featured-products"],

//   initialPageParam: 1,

//   queryFn: async ({ pageParam }: { pageParam: number }) => {
//     return FETCHER(`product?page=${pageParam}&limit=${LIMIT}`);
//   },

//   getNextPageParam: (lastPage: any, pages) => {
//     const total = lastPage?.data?.pagination?.total;
//     const loaded = pages.length * LIMIT;

//     if (loaded >= total) return undefined;

//     return pages.length + 1;
//   },
// });

//   const featuredProducts =
//     featuredData?.pages.flatMap((page) => page?.data?.products) || [];

//   return (
//     <div className="bg-gray-50">

//       {/* Banner */}
//       {bannerLoading ? (
//         <BannerSkeleton />
//       ) : (
//         <BannerSlider banners={bannerData?.data?.data || []} />
//       )}

//       {/* Categories */}
//       {categoryLoading ? (
//         <CategorySkeleton />
//       ) : (
//         <>
//           <div className="lg:hidden">
//             <CategorySlider categories={categoryData?.data?.data || []} />
//           </div>

//           <div className="hidden lg:block">
//             <TopCategories category={categoryData?.data?.data || []} />
//           </div>
//         </>
//       )}

//       {/* Offers */}
//       {offerData?.data?.products?.length > 0 && (
//         <FeatureProducts
//           products={offerData?.data?.products}
//           total={offerData?.data?.products?.length}
//           loadMore={() => {}}
//           loadingMore={false}
//           title="Special Offers"
//         />
//       )}

//       {/* New Arrival */}
//       {newArrivalData ? (
//         <MyProductCard
//           products={newArrivalData?.data?.products}
//           title="New Arrivals"
//           link="/products/new-arrival"
//         />
//       ) : (
//         <ProductSliderSkeleton />
//       )}

//       {/* Best Seller */}
//       {bestSellerData ? (
//         <MyProductCard
//           products={bestSellerData?.data?.products}
//           title="Best Sellers"
//           link="/products/best-selling"
//         />
//       ) : (
//         <ProductSliderSkeleton />
//       )}

//       {/* Top Seller */}
//       {topSellerData ? (
//         <MyProductCard
//           products={topSellerData?.data?.products}
//           title="Top Sellers"
//           link="/products/top-selling"
//         />
//       ) : (
//         <ProductSliderSkeleton />
//       )}

//       {/* Featured */}
//       {featuredLoading ? (
//         <ProductSliderSkeleton />
//       ) : (
//         <FeatureProducts
//           products={featuredProducts}
//           total={featuredProducts.length}
//           loadMore={() => hasNextPage && fetchNextPage()}
//           loadingMore={isFetchingNextPage}
//           title="Featured Products"
//         />
//       )}
//     </div>
//   );
// }

"use client";

import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { useState, useEffect, useCallback, useMemo } from "react";
import { FETCHER } from "./server-action/api";
import { CategorySlider } from "./src/components/features/Categories/CategorySlider";
import FeatureProducts from "./src/components/features/Product/FeatureProducts";
import MyProductCard from "./src/components/features/Product/MyProductCard";
import BannerSlider from "./src/components/UI/BannerSection";
import BannerSkeleton from "./src/components/UI/BannerSkeleton";
import CategorySkeleton from "./src/components/UI/CategorySkeleton";
import ProductSliderSkeleton from "./src/components/UI/ProductSliderSkeleton";
import TopCategories from "./src/components/UI/TopCategories";
import { useInView } from "react-intersection-observer";

const LIMIT = 20;

/* ---------------- Reusable Query Config ---------------- */
const queryConfig = {
  refetchOnWindowFocus: false,
};

/* ---------------- Scroll Progress Hook ---------------- */
const useScrollProgress = () => {
  const [progress, setProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const height =
        document.documentElement.scrollHeight - window.innerHeight;

      setProgress((scrollTop / height) * 100);
      setIsScrolled(scrollTop > 50);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return { progress, isScrolled };
};

export default function Home() {
  const { progress, isScrolled } = useScrollProgress();

  const { ref: loadMoreRef, inView } = useInView({
    threshold: 0.2,
  });

  /* ---------------- Queries ---------------- */

  const bannerQuery = useQuery<any>({
    queryKey: ["banner"],
    queryFn: () => FETCHER("banner"),
    staleTime: 5 * 60 * 1000,
    ...queryConfig,
  });

  const categoryQuery = useQuery<any>({
    queryKey: ["category"],
    queryFn: () => FETCHER("category"),
    staleTime: 10 * 60 * 1000,
    ...queryConfig,
  });

  const offerQuery = useQuery<any>({
    queryKey: ["offers"],
    queryFn: () => FETCHER("product?differenciator=Offer&limit=20"),
    staleTime: 3 * 60 * 1000,
    ...queryConfig,
  });

  const createProductQuery = (key: string, type: string) =>
    useQuery<any>({
      queryKey: [key],
      queryFn: () => FETCHER(`product?differenciator=${type}&limit=8`),
      staleTime: 5 * 60 * 1000,
      ...queryConfig,
    });

  const newArrivalQuery = createProductQuery("new-arrival", "New Arrival");
  const bestSellerQuery = createProductQuery("best-seller", "Best Seller");
  const topSellerQuery = createProductQuery("top-seller", "Top Selling");

  /* ---------------- Infinite Products ---------------- */

  const {
    data: featuredData,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useInfiniteQuery<any>({
    queryKey: ["featured-products"],
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      FETCHER(`product?page=${pageParam}&limit=${LIMIT}`),
    getNextPageParam: (lastPage, pages) => {
      const total = lastPage?.data?.pagination?.total || 0;
      return pages.length * LIMIT < total
        ? pages.length + 1
        : undefined;
    },
    ...queryConfig,
  });

  /* ---------------- Effects ---------------- */

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage]);

  /* ---------------- Memo ---------------- */

  const featuredProducts = useMemo(
    () =>
      featuredData?.pages.flatMap(
        (p: any) => p?.data?.products || []
      ) || [],
    [featuredData]
  );

  const loadMore = useCallback(() => {
    if (hasNextPage) fetchNextPage();
  }, [hasNextPage]);

  /* ---------------- UI ---------------- */

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white min-h-screen">

      {/* Scroll Progress */}
      {isScrolled && (
        <div className="fixed top-0 left-0 right-0 h-1 bg-orange-100 z-50">
          <div
            className="h-full bg-gradient-to-r from-orange-500 to-orange-600 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {/* Banner */}
      <section>
        {bannerQuery.isLoading ? (
          <BannerSkeleton />
        ) : (
          <BannerSlider banners={bannerQuery.data?.data?.data || []} />
        )}
      </section>

      {/* Categories */}
      <section className="mt-10 mr-1 ml-1">
        {categoryQuery.isLoading ? (
          <CategorySkeleton />
        ) : (
          <>
            <div className="lg:hidden">
              <CategorySlider categories={categoryQuery.data?.data?.data || []} />
            </div>
            <div className="hidden lg:block">
              <TopCategories category={categoryQuery.data?.data?.data || []} variant="slider" />
            </div>
          </>
        )}
      </section>

      {/* Offers */}
      {offerQuery.data?.data?.products?.length > 0 && (
        <section className="mt-14">
          <FeatureProducts
            products={offerQuery.data.data.products}
            total={offerQuery.data.data.products.length}
            loadMore={() => {}}
            loadingMore={false}
            title="Special Offers"
          />
        </section>
      )}

      {/* Product Sections */}
      {[newArrivalQuery, bestSellerQuery, topSellerQuery].map((query, i) => {
        const titles = ["New Arrivals", "Best Sellers", "Top Sellers"];
        const links = [
          "/products/new-arrival",
          "/products/best-selling",
          "/products/top-selling",
        ];

        return (
          query.data?.data?.products?.length > 0 && (
            <section key={i} className="mt-14">
              <MyProductCard
                products={query.data.data.products}
                title={titles[i]}
                link={links[i]}
              />
            </section>
          )
        );
      })}

      {/* Featured */}
      <section className="mt-14 pb-20">
        {isLoading ? (
          <ProductSliderSkeleton />
        ) : (
          <>
            <FeatureProducts
              products={featuredProducts}
              total={featuredProducts.length}
              loadMore={loadMore}
              loadingMore={isFetchingNextPage}
              title="Featured Products"
            />

            {hasNextPage && (
              <div ref={loadMoreRef} className="flex justify-center py-8">
                {isFetchingNextPage ? (
                  <div className="animate-spin w-6 h-6 border-2 border-orange-500 border-t-transparent rounded-full" />
                ) : (
                  <button
                    onClick={loadMore}
                    className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
                  >
                    Load More
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </section>

      {/* Back to top */}
      {isScrolled && (
        <button
          onClick={() =>
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
          className="fixed bottom-20 right-6 bg-orange-500 text-white p-3 rounded-full shadow-lg hover:scale-110 transition"
        >
          ↑
        </button>
      )}
    </div>
  );
}