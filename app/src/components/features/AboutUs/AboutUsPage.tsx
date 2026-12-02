
"use client";
import Image from "next/image";
import { FETCHER } from "../../../../server-action/api";
import { useEffect, useState } from "react";



export default function AboutUsPage() {

    const [aboutUsData, setAboutUsData] = useState<any>(null);

    useEffect(() => {
        const loadData = async () => {
            try {
                const res = await FETCHER<any>("aboutus");
                setAboutUsData(res?.data?.data || null);
            } catch (error) {
                console.error("About Us page fetch failed:", error);
            }
        }
        loadData();
    }, []);


    return (
        <div className="bg-gray-50 max-w-7xl mx-auto p-4">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {
                    aboutUsData?.[0] ? (
                        <>
                            <div>
                                <h2 className="text-xl md:text-3xl font-bold text-gray-800 border-b-2 border-[#f85606] pb-3">
                                    {aboutUsData?.[0]?.title}
                                </h2>

                                {/* Content */}
                                <div className="text-gray-700 text-sm md:text-base leading-relaxed md:leading-loose space-y-4 whitespace-pre-line">
                                    {aboutUsData?.[0]?.content}
                                </div>

                            </div>
                            <div>
                                <img
                                    src={aboutUsData?.[0]?.imageUrl}
                                    alt="About Us Image"
                                    className="w-full h-auto rounded-lg shadow-md"
                                />
                            </div>
                        </>
                    ) : null
                }
            </div>
        </div>
    )
}