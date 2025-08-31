import { Controller, Get, HttpCode } from '@nestjs/common';
import { GetProductsUseCase } from '../application/get-products.usecase';

@Controller('products')
export class ProductsController {
  constructor(private readonly getProducts: GetProductsUseCase) {}
  @Get()
  @HttpCode(200)
  async list() {
    return await this.getProducts.execute();
  }
}
