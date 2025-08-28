import { v4 as uuidv4 } from 'uuid';
import { IOrderRepository } from '../../domain/order/order.repository';
import { IProductRepository } from '../../domain/product/product.repository';
import { Order } from '../../domain/order/entities/order.entity';
import { OrderItemVO } from '../../domain/order/value-objects/order-item.vo';

// Command input (DTO) for creating an order
export type CreateOrderCommand = {
  customerId: string;
  items: Array<{ productId: string; quantity: number }>;
};

// Response shape (could map domain to API-friendly DTO)
export type CreatedOrderDTO = {
  id: string;
  customerId: string;
  status: string;
  items: Array<{ productId: string; quantity: number }>;
  total: number;
};

export class CreateOrderUseCase {
  constructor(
    private readonly orderRepo: IOrderRepository,
    private readonly productRepo: IProductRepository,
  ) {}

  async execute(cmd: CreateOrderCommand): Promise<CreatedOrderDTO> {
    if (!cmd.customerId) throw new Error('customerId is required');
    if (!cmd.items?.length) throw new Error('items are required');

    // Validate products exist and calculate total
    const products = await this.productRepo.findAll();
    const priceMap = new Map(products.map((p) => [p.id, p.price]));

    const order = new Order(uuidv4(), cmd.customerId);
    let total = 0;

    for (const it of cmd.items) {
      if (!priceMap.has(it.productId)) {
        throw new Error(`Product not found: ${it.productId}`);
      }
      const item = new OrderItemVO(it.productId, it.quantity);
      order.addItem(item);
      total += priceMap.get(it.productId)! * it.quantity;
    }

    await this.orderRepo.save(order);

    return {
      id: order.id,
      customerId: order.customerId,
      status: order.status,
      items: order.items.map((i) => ({
        productId: i.productId,
        quantity: i.quantity,
      })),
      total,
    };
  }
}
