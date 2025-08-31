import { Module } from '@nestjs/common';
import { CatalogModule } from './catalog/catalog.module';
import { OrderingModule } from './ordering/ordering.module';

@Module({
  imports: [CatalogModule, OrderingModule],
})
export class AppModule {}
