import { FETCHER } from "../server-action/api";
import { CategoryLayoutClient } from "../src/components/features/Categories/CategoryClientLayout";
import { ICategory } from "../src/types/global.types";

export default async function CategoryLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const catRes = await FETCHER<any>("category");
    const categories: ICategory[] = catRes?.data?.data || [];

    return (
        <CategoryLayoutClient categories={categories}>
            {children}
        </CategoryLayoutClient>
    );
}