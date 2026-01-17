import { PrismaService } from '../prisma.service';
export declare class TransactionsController {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(user: {
        userId: string;
    }, body: unknown): Promise<{
        items: {
            name: string;
            qty: number;
            price: number;
            category: string;
            expiryDate: Date | null;
            id: string;
            transactionId: string;
        }[];
    } & {
        category: string;
        store: string;
        date: Date;
        total: number;
        id: string;
        createdAt: Date;
        userId: string;
    }>;
    list(user: {
        userId: string;
    }, from?: string, to?: string, category?: string): Promise<({
        items: {
            name: string;
            qty: number;
            price: number;
            category: string;
            expiryDate: Date | null;
            id: string;
            transactionId: string;
        }[];
    } & {
        category: string;
        store: string;
        date: Date;
        total: number;
        id: string;
        createdAt: Date;
        userId: string;
    })[]>;
    summary(user: {
        userId: string;
    }, month: string): Promise<{
        totalSpend: number;
        spendByCategory: Record<string, number>;
        budgetAmount: number;
        percentOfBudget: number | null;
    }>;
}
