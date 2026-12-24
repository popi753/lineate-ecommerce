import { ListingPageHeader, FilterApplied, ListingPageContent } from "@/components"
import { useListingPage } from '@/hooks';

export default function ListingPage() {
    const {
        data,
        isLoading,
        isError,
        from,
        to,
        setFrom,
        setTo,
        sort,
        setSort,
        page,
        setPage,
        pageArr,
    } = useListingPage();

    return (
        <>
            <div className="flex flex-col flex-wrap w-full">
                {isLoading ? <div>loading...</div>
                    : isError ? <div>something went wrong</div>
                        :
                        <>
                            <ListingPageHeader
                                meta={data?.meta}
                                setFrom={setFrom}
                                setTo={setTo}
                                sort={sort}
                                setSort={setSort}
                            />
                            {(from || to) &&
                                <FilterApplied from={from} setFrom={setFrom} to={to} setTo={setTo} />
                            }
                            <ListingPageContent
                                products={data?.products ?? []}
                                meta={data?.meta}
                                page={page}
                                setPage={setPage}
                                pageArr={pageArr}
                            />
                        </>
                }
            </div>
        </>
    )
}