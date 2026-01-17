import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { DemoController } from './demo.controller';

@Module({
  controllers: [DemoController],
  providers: [PrismaService]
})
export class DemoModule {}

