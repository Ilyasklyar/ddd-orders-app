import { Module } from '@nestjs/common';
import { OrdersController } from './infrastructure/orders.controller';
import { InMemoryOrderRepository } from './infrastructure/order.inmemory.repository';
import { CreateOrderUseCase } from './application/create-order.usecase';
import { ListOrdersUseCase } from './application/list-orders.usecase';
import { CatalogModule } from '../catalog/catalog.module';
import { IOrderRepository } from './domain/order.repository';
import { IProductRepository } from '../catalog/domain/product.repository';
import { InMemoryProductRepository } from 'src/catalog/infrastructure/product.inmemory.repository';
import { GetProductsUseCase } from 'src/catalog/application/get-products.usecase';

@Module({
  imports: [CatalogModule],
  controllers: [OrdersController],
  providers: [
    { provide: 'ProductRepository', useClass: InMemoryProductRepository },
    { provide: 'OrderRepository', useClass: InMemoryOrderRepository },
    {
      provide: GetProductsUseCase,
      useFactory: (productRepo: IProductRepository) =>
        new GetProductsUseCase(productRepo),
      inject: ['ProductRepository'],
    },
    {
      provide: CreateOrderUseCase,
      useFactory: (
        orderRepo: IOrderRepository,
        productRepo: IProductRepository,
      ) => new CreateOrderUseCase(orderRepo, productRepo),
      inject: ['OrderRepository', 'ProductRepository'],
    },
    {
      provide: ListOrdersUseCase,
      useFactory: (orderRepo: IOrderRepository) =>
        new ListOrdersUseCase(orderRepo),
      inject: ['OrderRepository'],
    },
  ],
})
export class OrderingModule {}
