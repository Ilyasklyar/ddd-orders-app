// Repository interface for Products (domain abstraction).
export interface IProductRepository {
  findAll(): Promise<ProductDTO[]>;
  findById(id: string): Promise<ProductDTO | null>;
}

// Lightweight DTO for transferring product data across layers.
export type ProductDTO = {
  id: string;
  name: string;
  price: number;
};
