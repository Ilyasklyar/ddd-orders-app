import { IOrderRepository } from '../../domain/order/order.repository';

export type OrderListItemDTO = {
  id: string;
  customerId: string;
  status: string;
  items: Array<{ productId: string; quantity: number }>;
};

export class ListOrdersUseCase {
  constructor(private readonly orderRepo: IOrderRepository) {}

  async execute(): Promise<OrderListItemDTO[]> {
    const orders = await this.orderRepo.findAll();
    return orders.map((o) => ({
      id: o.id,
      customerId: o.customerId,
      status: o.status,
      items: o.items.map((i) => ({
        productId: i.productId,
        quantity: i.quantity,
      })),
    }));
  }
}
