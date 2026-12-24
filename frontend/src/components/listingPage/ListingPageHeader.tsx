import type { Dispatch, SetStateAction } from "react";
import { Filter, Sorter } from "./";
import type { Meta } from "@/types";

type ListingPageHeaderProps = {
    meta: Meta | undefined;
    setFrom: Dispatch<SetStateAction<string>>
    setTo: Dispatch<SetStateAction<string>>
    sort: string;
    setSort: Dispatch<SetStateAction<string>>;
}

export default function ListingPageHeader({ meta, setFrom, setTo, sort, setSort }: ListingPageHeaderProps) {
    return (
        <header className="flex items-center px-8 pt-14 pb-2.5">
            <p className="text-2xl font-bold">Products</p>
            <div className="flex items-center gap-8 ml-auto">
                <div>
                    {meta ? <p className="text-sm">
                        Showing {meta?.from}-{meta?.to} of {meta?.total} results
                    </p> : null}
                </div>
                <div className="border-2 border-gray-300 h-4 w-0"></div>
                <Filter setFrom={setFrom} setTo={setTo} />
                <Sorter sort={sort} setSort={setSort} />
            </div>
        </header>
    )
}