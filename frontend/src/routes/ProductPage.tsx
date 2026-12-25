import { useProductPage } from "@/hooks";
import { ProductPageContent } from "@/components";

export default function ProductPage() {
  const {
    product,
    isLoading,
    isError,
    formError,
    handleSubmit,
  } = useProductPage();

  return (
    <>
      {isLoading ? (
        <p className="p-6">Loading...</p>
      ) : isError || !product ? (
        <p className="p-6">Something went wrong</p>
      ) : (
        <ProductPageContent
          product={product}
          formError={formError}
          handleSubmit={handleSubmit}
        />
      )}
    </>
  );
}
