import { OrderAggregate } from './entities/order.aggregate';

export interface IOrderRepository {
  save(order: OrderAggregate): Promise<void>;
  findById(id: string): Promise<OrderAggregate | null>;
  findAll(): Promise<OrderAggregate[]>;
}
