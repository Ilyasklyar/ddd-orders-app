import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import {
  CreateOrderUseCase,
  CreateOrderCommand,
} from '../application/create-order.usecase';
import { ListOrdersUseCase } from '../application/list-orders.usecase';
import {
  IsArray,
  IsNotEmpty,
  IsString,
  IsInt,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

class CreateItemDTO {
  @IsString() @IsNotEmpty() productId!: string;
  @IsInt() @Min(1) quantity!: number;
}

class CreateOrderDTO {
  @IsString() @IsNotEmpty() customerId!: string;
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
    return this.listOrders.execute();
  }

  @Post()
  @HttpCode(201)
  async create(@Body() body: CreateOrderDTO) {
    const cmd: CreateOrderCommand = {
      customerId: body.customerId,
      items: body.items,
    };
    return this.createOrder.execute(cmd);
  }
}
