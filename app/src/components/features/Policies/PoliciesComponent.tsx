"use client";
import { FETCHER } from "../../../../server-action/api";
import { useEffect, useState } from "react";

export default function PoliciesPage({ category }: { category: string }) {
  const [returnPolicyData, setReturnPolicyData] = useState<any>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await FETCHER<any>("returnpolicy");
        setReturnPolicyData(res?.data?.data || null);
      } catch (error) {
        console.error("Return Policy page fetch failed:", error);
      }
    };
    loadData();
  }, []);

  const data = returnPolicyData?.length
    ? returnPolicyData?.filter((item: any) => item.category === category)?.[0]
    : null;
  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {data && (
          <div className="bg-white rounded-xl shadow-sm p-6 md:p-10 space-y-6">

            {/* Title */}
            <h2 className="text-xl md:text-3xl font-bold text-gray-800 border-b-2 border-[#f85606] pb-3">
              {data.title}
            </h2>

            {/* Content */}
            <div className="text-gray-700 text-sm md:text-base leading-relaxed md:leading-loose space-y-4 whitespace-pre-line">
              {data.content}
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
