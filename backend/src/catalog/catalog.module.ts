import { Module } from '@nestjs/common';
import { ProductsController } from './infrastructure/products.controller';
import { InMemoryProductRepository } from './infrastructure/product.inmemory.repository';
import { GetProductsUseCase } from './application/get-products.usecase';
import { IProductRepository } from './domain/product.repository';

@Module({
  controllers: [ProductsController],
  providers: [
    { provide: 'PRODUCT_REPOSITORY', useClass: InMemoryProductRepository },
    {
      provide: GetProductsUseCase,
      useFactory: (repo: IProductRepository) => new GetProductsUseCase(repo),
      inject: ['PRODUCT_REPOSITORY'],
    },
  ],
  exports: [GetProductsUseCase],
})
export class CatalogModule {}
