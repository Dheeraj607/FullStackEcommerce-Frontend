// src/app/models/product.model.ts
export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  imageUrl?: string;
  isInStock?: boolean;
}
