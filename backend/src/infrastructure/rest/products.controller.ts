import { Controller, Get, HttpCode } from '@nestjs/common';
import { GetProductsUseCase } from '../../application/products/get-products.usecase';

@Controller('products')
export class ProductsController {
  constructor(private readonly getProducts: GetProductsUseCase) {}

  @Get()
  @HttpCode(200)
  async list() {
    // Controller should be thin: delegate to use case
    return await this.getProducts.execute();
  }
}
