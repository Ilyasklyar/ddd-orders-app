export interface IProductRepository {
  findAll(): Promise<ProductDTO[]>;
  findById(id: string): Promise<ProductDTO | null>;
}

export type ProductDTO = { id: string; name: string; price: number };
