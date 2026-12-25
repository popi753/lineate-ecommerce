import { CartIcon, PrimaryButton } from "@/components";

export type AddToCartFormProps = {
    formError: { quantity: string; general: string };
    handleSubmit: (event: React.SubmitEvent<HTMLFormElement>) => void;
    quantity: number
};

export function AddToCartForm({ handleSubmit, formError, quantity }: AddToCartFormProps) {
    return (
        <form
            className="flex flex-col gap-12 w-full"
            onSubmit={handleSubmit}
        >
            <div className="flex flex-col items-end gap-4">
                <div>
                    <p>Quantity</p>
                    {formError.quantity && (
                        <span className="text-orange-600">{formError.quantity}</span>
                    )}
                </div>

                <select
                    className="h-10 w-18 rounded-lg border border-gray-300 px-2"
                    name="quantity"
                    defaultValue={1}
                >
                    {new Array(quantity || 1)
                        .fill(0)
                        .map((_, index) => (
                            <option className="bg-white text-black" key={index} value={index + 1}>
                                {index + 1}
                            </option>
                        ))}
                </select>
            </div>
            {formError.general && (
                <p className="text-orange-600">{formError.general}</p>
            )}

            <PrimaryButton
                type="submit"
                size="small"
            >
                <CartIcon />
                Add to Cart
            </PrimaryButton>
        </form>
    )
}