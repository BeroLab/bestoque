import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { SharedModule } from './shared/shared.module';

@Module({
  imports: [ProductsModule, SharedModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
