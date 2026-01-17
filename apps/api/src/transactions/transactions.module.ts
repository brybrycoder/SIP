import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { TransactionsController } from './transactions.controller';

@Module({
  controllers: [TransactionsController],
  providers: [PrismaService]
})
export class TransactionsModule {}

