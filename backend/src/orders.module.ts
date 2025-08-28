// Wires up use cases and repositories for DI in Nest.
import { Module } from '@nestjs/common';

// Domain repo interfaces (tokens)
import { IProductRepository } from './domain/product/product.repository';
import { IOrderRepository } from './domain/order/order.repository';

// In-memory implementations
import { InMemoryProductRepository } from './infrastructure/persistence/product.inmemory.repository';
import { InMemoryOrderRepository } from './infrastructure/persistence/order.inmemory.repository';

// Use cases
import { GetProductsUseCase } from './application/products/get-products.usecase';
import { CreateOrderUseCase } from './application/orders/create-order.usecase';
import { ListOrdersUseCase } from './application/orders/list-orders.usecase';

// Controllers
import { ProductsController } from './infrastructure/rest/products.controller';
import { OrdersController } from './infrastructure/rest/orders.controller';

@Module({
  controllers: [ProductsController, OrdersController],
  providers: [
    // Repositories
    { provide: 'ProductRepository', useClass: InMemoryProductRepository },
    { provide: 'OrderRepository', useClass: InMemoryOrderRepository },

    // Use cases (inject repositories manually)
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
export class OrdersModule {}
