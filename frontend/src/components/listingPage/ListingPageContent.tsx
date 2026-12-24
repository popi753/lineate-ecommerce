import type { Dispatch, SetStateAction } from "react";
import { ProductCard, Pagination } from "./";
import type { Product, Meta } from "@/types";

type ListingPageContentProps = {
    products: Product[];
    meta: Meta | undefined;
    page: string;
    setPage: Dispatch<SetStateAction<string>>;
    pageArr: (number | string)[];
}

export default function ListingPageContent({ products, meta, page, setPage, pageArr }: ListingPageContentProps) {
    return (
        <div className="flex-1 flex flex-col flex-wrap gap-6 p-6">
            <div className="flex-1 flex flex-wrap flex-row gap-x-12 gap-y-6 justify-center">
                {meta?.total ? products.map((product: Product) => (
                    <ProductCard
                        key={product.id}
                        product={product}>
                    </ProductCard>
                )) : "No products found"
                }
            </div>
            {meta?.total ? <Pagination page={page || "1"} setPage={setPage} pageArr={pageArr} /> : null}
        </div>
    )
}