import type { EnrichedProduct } from "@/types";
import { type AddToCartFormProps, AddToCartForm } from "./AddToCartForm";

type ProductPageContentProps = Omit<AddToCartFormProps, "quantity"> & {
    product: EnrichedProduct;
};

export default function ProductPageContent({ product, formError, handleSubmit }: ProductPageContentProps) {
    return (
        <div className="p-6 w-full flex flex-col items-start">
            <p className="p-6 text-left text-sm">Listing/Product</p>
            <div className="w-full flex flex-row flex-wrap gap-10 content-start">
                <div
                    className="min-h-96 flex-1 rounded-xl bg-gray-300 bg-contain bg-center bg-no-repeat bg-blend-multiply"
                    style={{ backgroundImage: `url(${product.img})` }}
                />

                <div className="flex-1 flex flex-col gap-10">
                    <div className="flex flex-col justify-between items-end gap-5 w-full">
                        <p className="h-12 text-2xl font-semibold">{product.name}</p>
                        <p className="h-12 text-2xl font-semibold">${product.price}</p>
                    </div>

                    <AddToCartForm
                        formError={formError}
                        handleSubmit={handleSubmit}
                        quantity={product.quantity}
                    />

                    <div className="h-0 w-full border-t border-gray-300"></div>
                    <div className="flex w-full flex-col items-start gap-2">
                        <div>
                            <p className="text-left text-xl font-medium">Description</p>
                        </div>

                        <p className="text-left">
                            {product.description || "Description not available"}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}