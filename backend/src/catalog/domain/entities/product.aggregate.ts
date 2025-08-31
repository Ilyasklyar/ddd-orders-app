export class ProductAggregate {
  constructor(
    private readonly _id: string,
    private _name: string,
    private _price: number,
  ) {
    if (!_id) throw new Error('Product id is required');
    if (!_name) throw new Error('Product name is required');
    if (_price < 0) throw new Error('Price cannot be negative');
  }

  get id() {
    return this._id;
  }
  get name() {
    return this._name;
  }
  get price() {
    return this._price;
  }
}
