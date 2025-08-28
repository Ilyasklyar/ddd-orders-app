import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import {
  CreateOrderUseCase,
  CreateOrderCommand,
} from '../../application/orders/create-order.usecase';
import { ListOrdersUseCase } from '../../application/orders/list-orders.usecase';
import {
  IsArray,
  IsNotEmpty,
  IsString,
  IsInt,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

// Request DTOs with validation — stay at the edge (controller layer)
class CreateItemDTO {
  @IsString()
  @IsNotEmpty()
  productId!: string;

  @IsInt()
  @Min(1)
  quantity!: number;
}

class CreateOrderDTO {
  @IsString()
  @IsNotEmpty()
  customerId!: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateItemDTO)
  items!: CreateItemDTO[];
}

@Controller('orders')
export class OrdersController {
  constructor(
    private readonly createOrder: CreateOrderUseCase,
    private readonly listOrders: ListOrdersUseCase,
  ) {}

  @Get()
  @HttpCode(200)
  async list() {
    return await this.listOrders.execute();
  }

  @Post()
  @HttpCode(201)
  async create(@Body() body: CreateOrderDTO) {
    const cmd: CreateOrderCommand = {
      customerId: body.customerId,
      items: body.items.map((i) => ({
        productId: i.productId,
        quantity: i.quantity,
      })),
    };
    return await this.createOrder.execute(cmd);
  }
}
