import { PrismaService } from '../prisma.service';
export declare class PantryController {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(user: {
        userId: string;
    }, body: unknown): Promise<{
        name: string;
        qty: number;
        category: string;
        expiryDate: Date;
        id: string;
        createdAt: Date;
        userId: string;
    }>;
    list(user: {
        userId: string;
    }): Promise<{
        name: string;
        qty: number;
        category: string;
        expiryDate: Date;
        id: string;
        createdAt: Date;
        userId: string;
    }[]>;
    upcoming(user: {
        userId: string;
    }, days?: string): Promise<{
        name: string;
        qty: number;
        category: string;
        expiryDate: Date;
        id: string;
        createdAt: Date;
        userId: string;
    }[]>;
    consume(user: {
        userId: string;
    }, id: string): Promise<{
        success: boolean;
        message: string;
        beforeExpiry?: undefined;
    } | {
        success: boolean;
        beforeExpiry: boolean;
        message?: undefined;
    }>;
}
