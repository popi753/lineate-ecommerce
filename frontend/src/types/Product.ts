export type Product = {
  id: string;
  name: string;
  img: string;
  price: number;
};

export type EnrichedProduct = Product & {
  description: string;
  quantity: number;
};
