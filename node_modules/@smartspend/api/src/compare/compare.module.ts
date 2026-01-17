import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CompareController } from './compare.controller';

@Module({
  controllers: [CompareController],
  providers: [PrismaService]
})
export class CompareModule {}

