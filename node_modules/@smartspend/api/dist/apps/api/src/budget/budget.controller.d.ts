import { PrismaService } from '../prisma.service';
export declare class BudgetController {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getCurrent(user: {
        userId: string;
    }, month: string): Promise<{
        amount: number;
        id: string;
        userId: string;
        monthYYYYMM: string;
    } | null>;
    upsertCurrent(user: {
        userId: string;
    }, body: unknown): Promise<{
        amount: number;
        id: string;
        userId: string;
        monthYYYYMM: string;
    }>;
}
