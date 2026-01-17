import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { BudgetController } from './budget.controller';

@Module({
  controllers: [BudgetController],
  providers: [PrismaService]
})
export class BudgetModule {}

