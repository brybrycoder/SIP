import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { ImpactController } from './impact.controller';

@Module({
  controllers: [ImpactController],
  providers: [PrismaService]
})
export class ImpactModule {}

