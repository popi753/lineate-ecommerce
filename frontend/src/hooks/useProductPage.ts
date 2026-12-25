import { useCallback, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router";
import { onFetchProduct } from "@/model/product";

export default function useProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formError, setFormError] = useState({
    quantity: "",
    general: "",
  });

  const { data, isLoading, isError } = useQuery({
    queryKey: ["product", id],
    queryFn: () => onFetchProduct({ id: id! }),
    enabled: Boolean(id),
    retry: false,
  });

  const product = data?.product;

  const handleSubmit = useCallback(
    (e: React.SubmitEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!product) return;

      const form = e.currentTarget;
      const quantityInput = form.elements.namedItem(
        "quantity",
      ) as HTMLSelectElement | null;
      const quantity = Number(quantityInput?.value ?? 1);

      if (!Number.isInteger(quantity) || quantity < 1) {
        setFormError((prev) => ({
          ...prev,
          quantity: "Please select a valid quantity.",
        }));
        return;
      }

      const token = window.localStorage.getItem("token") || "";
      if (!token) {
        navigate("/auth");
        return;
      }

      console.log("Add to cart", { product, quantity, token });

      setFormError({ quantity: "", general: "" });
    },
    [product, navigate],
  );

  return {
    product,
    isLoading,
    isError,
    formError,
    handleSubmit,
  };
}
