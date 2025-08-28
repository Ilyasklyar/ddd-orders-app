// In-memory implementation for products. Seeds a small catalog.
import {
  IProductRepository,
  ProductDTO,
} from '../../domain/product/product.repository';

export class InMemoryProductRepository implements IProductRepository {
  private products: ProductDTO[] = [
    { id: 'p-1', name: 'Coffee Beans 1kg', price: 15.99 },
    { id: 'p-2', name: 'Green Tea 200g', price: 7.49 },
    { id: 'p-3', name: 'Espresso Cup', price: 5.0 },
  ];

  findAll(): Promise<ProductDTO[]> {
    return Promise.resolve([...this.products]);
  }

  findById(id: string): Promise<ProductDTO | null> {
    const product = this.products.find((p) => p.id === id) ?? null;
    return Promise.resolve(product);
  }
}
