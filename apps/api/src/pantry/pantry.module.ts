import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { PantryController } from './pantry.controller';

@Module({
  controllers: [PantryController],
  providers: [PrismaService]
})
export class PantryModule {}

