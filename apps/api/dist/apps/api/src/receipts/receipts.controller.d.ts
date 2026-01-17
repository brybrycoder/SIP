import { PrismaService } from '../prisma.service';
import { OcrService } from './ocr.service';
export declare class ReceiptsController {
    private readonly prisma;
    private readonly ocr;
    constructor(prisma: PrismaService, ocr: OcrService);
    upload(user: {
        userId: string;
    }, file?: Express.Multer.File, store?: string): Promise<{
        success: boolean;
        message: string;
        receipt?: undefined;
        ocrText?: undefined;
        lines?: undefined;
        skipped?: undefined;
    } | {
        success: boolean;
        receipt: {
            store: string | null;
            date: Date | null;
            id: string;
            createdAt: Date;
            userId: string;
            imagePath: string;
        };
        ocrText: string;
        lines: import("./receipt-parser").ParsedReceiptLine[];
        skipped: string[];
        message?: undefined;
    }>;
    parseText(user: {
        userId: string;
    }, body: unknown): Promise<{
        success: boolean;
        lines: import("./receipt-parser").ParsedReceiptLine[];
        skipped: string[];
    }>;
    confirm(user: {
        userId: string;
    }, body: any): Promise<{
        success: boolean;
        createdTransactionId: string;
        createdPantryItemIds: any[];
    }>;
    list(user: {
        userId: string;
    }): Promise<{
        store: string | null;
        date: Date | null;
        id: string;
        createdAt: Date;
        userId: string;
        imagePath: string;
    }[]>;
}
