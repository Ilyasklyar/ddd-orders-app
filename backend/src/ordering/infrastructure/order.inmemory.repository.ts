import { IOrderRepository } from '../domain/order.repository';
import { OrderAggregate } from '../domain/entities/order.aggregate';

export class InMemoryOrderRepository implements IOrderRepository {
  private orders: OrderAggregate[] = [];

  save(order: OrderAggregate): Promise<void> {
    const idx = this.orders.findIndex((o) => o.id === order.id);
    if (idx >= 0) {
      this.orders[idx] = order;
    } else {
      this.orders.push(order);
    }
    return Promise.resolve();
  }

  findById(id: string): Promise<OrderAggregate | null> {
    const order = this.orders.find((o) => o.id === id) ?? null;
    return Promise.resolve(order);
  }

  findAll(): Promise<OrderAggregate[]> {
    return Promise.resolve([...this.orders]);
  }
}
