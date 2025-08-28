// In-memory repository for Orders. Stores domain objects in memory.
// In real life you'd map to persistence models (ORM/SQL/NoSQL).

import { IOrderRepository } from '../../domain/order/order.repository';
import { Order } from '../../domain/order/entities/order.entity';

export class InMemoryOrderRepository implements IOrderRepository {
  private orders: Order[] = [];

  save(order: Order): Promise<void> {
    const idx = this.orders.findIndex((o) => o.id === order.id);
    if (idx >= 0) this.orders[idx] = order;
    else this.orders.push(order);
    return Promise.resolve();
  }

  findById(id: string): Promise<Order | null> {
    const order = this.orders.find((o) => o.id === id) ?? null;
    return Promise.resolve(order);
  }

  findAll(): Promise<Order[]> {
    return Promise.resolve([...this.orders]);
  }
}
