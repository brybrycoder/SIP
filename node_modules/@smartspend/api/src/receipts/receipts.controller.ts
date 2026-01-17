import {
  Body,
  Controller,
  Get,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { PrismaService } from '../prisma.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/current-user.decorator';
import { ReceiptParseTextSchema } from '@smartspend/shared';
import { parseReceiptText } from './receipt-parser';
import { OcrService } from './ocr.service';

@Controller('receipts')
@UseGuards(JwtAuthGuard)
export class ReceiptsController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly ocr: OcrService
  ) {}

  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: (req, file, cb) => {
          cb(null, process.env.UPLOAD_DIR ?? './uploads');
        },
        filename: (req, file, cb) => {
          const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, unique + extname(file.originalname));
        }
      })
    })
  )
  async upload(
    @CurrentUser() user: { userId: string },
    @UploadedFile() file?: Express.Multer.File,
    @Body('store') store?: string
  ) {
    if (!file) {
      return { success: false, message: 'No file uploaded' };
    }
    const receipt = await this.prisma.receipt.create({
      data: {
        userId: user.userId,
        imagePath: file.path
      }
    });
    const text = await this.ocr.extractText(file.path);
    const result = parseReceiptText(text);

    return {
      success: true,
      receipt,
      ocrText: text,
      lines: result.lines,
      skipped: result.skipped
    };
  }

  @Post('parseText')
  async parseText(
    @CurrentUser() user: { userId: string },
    @Body() body: unknown
  ) {
    const parsed = ReceiptParseTextSchema.parse(body);
    const result = parseReceiptText(parsed.text);

    return {
      success: true,
      lines: result.lines,
      skipped: result.skipped
    };
  }

  @Post('confirm')
  async confirm(
    @CurrentUser() user: { userId: string },
    @Body() body: any
  ) {
    const { store, items } = body;
    const now = new Date();
    
    const transaction = await this.prisma.transaction.create({
      data: {
        userId: user.userId,
        store: store ?? 'Unknown store',
        date: now,
        total: items.reduce((sum: number, l: any) => sum + l.price * l.qty, 0),
        category: 'Groceries',
        items: {
          create: items.map((line: any) => ({
            name: line.name,
            qty: line.qty,
            price: line.price,
            category: 'Groceries',
            expiryDate: line.expiryDate ? new Date(line.expiryDate) : null
          }))
        }
      }
    });

    const pantryCreates = items
      .filter((l: any) => l.expiryDate)
      .map((line: any) =>
        this.prisma.pantryItem.create({
          data: {
            userId: user.userId,
            name: line.name,
            qty: line.qty,
            category: 'Groceries',
            expiryDate: new Date(line.expiryDate)
          }
        })
      );

    const pantryItems = await this.prisma.$transaction(pantryCreates);

    return {
      success: true,
      createdTransactionId: transaction.id,
      createdPantryItemIds: pantryItems.map((p) => p.id)
    };
  }

  @Get()
  async list(@CurrentUser() user: { userId: string }) {
    const receipts = await this.prisma.receipt.findMany({
      where: { userId: user.userId },
      orderBy: { createdAt: 'desc' }
    });
    return receipts;
  }
}
