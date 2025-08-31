export class OrderItemVO {
  constructor(
    private readonly _productId: string,
    private readonly _quantity: number,
  ) {
    if (!_productId) throw new Error('productId is required');
    if (!Number.isInteger(_quantity) || _quantity <= 0)
      throw new Error('quantity must be positive');
  }

  get productId() {
    return this._productId;
  }
  get quantity() {
    return this._quantity;
  }
}
