import { PrismaService } from '../prisma.service';
export declare class CompareController {
    private readonly prisma;
    constructor(prisma: PrismaService);
    compare(item: string): Promise<{
        item: any;
        bestPriceStore: any;
        bestPrice: any;
        prices: any;
        isEstimate: boolean;
    }>;
}
