import { IProductRepository, ProductDTO } from '../domain/product.repository';

export class GetProductsUseCase {
  constructor(private readonly productRepo: IProductRepository) {}
  async execute(): Promise<ProductDTO[]> {
    return this.productRepo.findAll();
  }
}
