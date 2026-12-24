import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { onFetchProducts } from "@/model/product";

export default function useListingPage() {
  const [searchParams] = useSearchParams();
  const [page, setPage] = useState<string>(searchParams.get("page") || "");
  const [from, setFrom] = useState<string>("");
  const [to, setTo] = useState<string>("");
  const [sort, setSort] = useState<string>("");

  const { data, isLoading, isError } = useQuery({
    queryKey: ["products", page, from, to, sort],
    queryFn: () => onFetchProducts({ page, from, to, sort }),
    retry: false,
  });

  const pageArr: (number | string)[] = useMemo(() => {
    const currentPage = data?.meta?.current_page || 1;
    const totalPages = data?.meta?.last_page || 1;
    const pages = [];
    // Always show first 2 pages
    for (let i = 1; i <= Math.min(2, totalPages); i++) {
      pages.push(i);
    }

    // Add dots if gap exists
    if (currentPage > 4) {
      pages.push("...");
    }

    // Add neighbors (current page and adjacent pages)
    const start = Math.max(3, currentPage - 1);
    const end = Math.min(totalPages - 2, currentPage + 1);

    for (let i = start; i <= end; i++) {
      if (!pages.includes(i)) {
        pages.push(i);
      }
    }

    // Add dots if gap exists
    if (currentPage < totalPages - 3) {
      pages.push("...");
    }

    // Always show last 2 pages
    for (let i = Math.max(totalPages - 1, 3); i <= totalPages; i++) {
      if (!pages.includes(i)) {
        pages.push(i);
      }
    }

    return pages;
  }, [data?.meta?.current_page, data?.meta?.last_page]);

  return {
    data,
    isLoading,
    isError,
    from,
    setFrom,
    to,
    setTo,
    sort,
    setSort,
    page,
    setPage,
    pageArr
  };
}
