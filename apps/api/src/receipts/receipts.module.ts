import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { ReceiptsController } from './receipts.controller';
import { OcrService } from './ocr.service';

@Module({
  controllers: [ReceiptsController],
  providers: [PrismaService, OcrService]
})
export class ReceiptsModule {}
