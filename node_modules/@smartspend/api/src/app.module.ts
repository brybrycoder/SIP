import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { BudgetModule } from './budget/budget.module';
import { TransactionsModule } from './transactions/transactions.module';
import { PantryModule } from './pantry/pantry.module';
import { ReceiptsModule } from './receipts/receipts.module';
import { CompareModule } from './compare/compare.module';
import { ImpactModule } from './impact/impact.module';
import { DemoModule } from './demo/demo.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    AuthModule,
    BudgetModule,
    TransactionsModule,
    PantryModule,
    ReceiptsModule,
    CompareModule,
    ImpactModule,
    DemoModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
