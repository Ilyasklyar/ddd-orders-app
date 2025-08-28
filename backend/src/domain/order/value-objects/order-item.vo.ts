// Value Object for an Order line. No identity, equality by value.
// Encapsulates invariant: quantity must be positive.

export class OrderItemVO {
  constructor(
    private readonly _productId: string,
    private readonly _quantity: number,
  ) {
    if (!_productId) throw new Error('productId is required');
    if (!Number.isInteger(_quantity) || _quantity <= 0) {
      throw new Error('quantity must be a positive integer');
    }
  }

  get productId() {
    return this._productId;
  }
  get quantity() {
    return this._quantity;
  }

  equals(other: OrderItemVO): boolean {
    return (
      this._productId === other._productId && this._quantity === other._quantity
    );
  }
}
