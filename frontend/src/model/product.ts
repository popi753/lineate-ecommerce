import type { Product, Meta, EnrichedProduct } from "@/types";
import indexFetch from ".";

export type onFetchProductsResult = {
  products: Product[];
  meta: Meta;
};

type onFetchProductsProps = {
  page: string;
  from?: string;
  to?: string;
  sort?: string;
};

export async function onFetchProducts({
  page,
  from,
  to,
  sort,
}: onFetchProductsProps): Promise<onFetchProductsResult> {
  const finaluri =
    "products" +
    (page ? "?page=" + page : "") +
    (from ? (page ? "&" : "?") + "filter[price_from]=" + from : "") +
    (to ? (page || from ? "&" : "?") + "filter[price_to]=" + to : "") +
    (sort ? (page || from || to ? "&" : "?") + "sort=" + sort : "");

  try {
    const result = await indexFetch({
      uri: finaluri,
      method: "GET",
    });
    return result;
  } catch (error) {
    console.log("Products fetch failed in model:", error);
    throw error;
  }
}

export async function onFetchProduct({
  id,
}: {
  id: string;
}): Promise<{ product: EnrichedProduct }> {
  try {
    const result = await indexFetch({
      uri: `products/${id}`,
      method: "GET",
    });
    return result;
  } catch (error) {
    console.log("Fetching products failed in model:", error);
    throw error;
  }
}
