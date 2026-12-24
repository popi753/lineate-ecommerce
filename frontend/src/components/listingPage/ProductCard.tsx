import { Link } from "react-router";
import type { Product } from "@/types/Product";

export default function ProductCard({ product }: { product: Product }) {
    return (
        <>
            <Link to={`/products/${product.id}`} className="flex flex-col items-center gap-3 flex-1"  >
                <div className="h-60 w-40 rounded-xl bg-[#ced6e045] bg-contain bg-center bg-no-repeat bg-blend-multiply" style={{ backgroundImage: `url(${product.img})` }}></div>
                <div className="flex max-w-full flex-col items-center gap-1">
                    <span className="max-w-full truncate text-lg font-medium" title={product.name}>{product.name}</span>
                    <span className="max-w-full truncate text-base font-medium">{`$ ${product.price}`}</span>
                </div>
            </Link>
        </>
    )
}