import { OrderItemVO } from '../value-objects/order-item.vo';

export type OrderStatus = 'CREATED' | 'PAID' | 'CANCELLED';

export class OrderAggregate {
  private _status: OrderStatus = 'CREATED';
  private _items: OrderItemVO[] = [];

  constructor(
    private readonly _id: string,
    private readonly _customerId: string,
  ) {
    if (!_id) throw new Error('Order id is required');
    if (!_customerId) throw new Error('Customer id is required');
  }

  get id() {
    return this._id;
  }
  get customerId() {
    return this._customerId;
  }
  get status() {
    return this._status;
  }
  get items() {
    return [...this._items];
  }

  addItem(item: OrderItemVO) {
    const idx = this._items.findIndex((i) => i.productId === item.productId);
    if (idx >= 0) {
      const existing = this._items[idx];
      this._items[idx] = new OrderItemVO(
        existing.productId,
        existing.quantity + item.quantity,
      );
    } else {
      this._items.push(item);
    }
  }

  markPaid() {
    if (this._status !== 'CREATED')
      throw new Error('Only CREATED orders can be paid');
    this._status = 'PAID';
  }

  cancel() {
    if (this._status === 'PAID')
      throw new Error('Paid order cannot be cancelled');
    this._status = 'CANCELLED';
  }
}
