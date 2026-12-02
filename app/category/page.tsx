"use client"

import { useEffect, useState } from "react";
import TopCategories from "../src/components/UI/TopCategories";
import { ICategory } from "../src/types/global.types";
import { FETCHER } from "../server-action/api";
import CategorySkeleton from "../src/components/UI/CategorySkeleton";


export default function Page() {
    const [category, setCategory] = useState<ICategory[]>([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        loadInitial();
    }, []);
    const loadInitial = async () => {
        try {
            const [catRes] = await Promise.all([
                FETCHER<any>("category"),
            ]);

            setCategory(catRes?.data?.data || []);
        } catch (err) {
            console.error("Home load error", err);
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="bg-gray-50">
            {loading ? <CategorySkeleton /> : <TopCategories category={category} title="Categories" />}
        </div>
    )
}