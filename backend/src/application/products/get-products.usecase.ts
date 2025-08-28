// Application layer: orchestrates domain + repos, no framework-specific details.
import {
  IProductRepository,
  ProductDTO,
} from '../../domain/product/product.repository';

export class GetProductsUseCase {
  constructor(private readonly productRepo: IProductRepository) {}

  async execute(): Promise<ProductDTO[]> {
    // Simple pass-through; here we could apply policies, filters, etc.
    return this.productRepo.findAll();
  }
}
