import { useState } from "react";
import { useSearchParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { onFetchProducts } from "@/model/product";

export default function useListingPage() {
  const [searchParams] = useSearchParams();
  const [page,] = useState<string>(searchParams.get("page") || "");
  const [from, setFrom] = useState<string>("");
  const [to, setTo] = useState<string>("");
  const [sort, setSort] = useState<string>("");

  const { data, isLoading, isError } = useQuery({
    queryKey: ["products", page, from, to, sort],
    queryFn: () => onFetchProducts({ page, from, to, sort }),
    retry: false,
  });

  return {
    data,
    isLoading,
    isError,
    from,
    setFrom,
    to,
    setTo,
    sort,
    setSort
  };
}
