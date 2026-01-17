import { PrismaService } from '../prisma.service';
export declare class ImpactController {
    private readonly prisma;
    constructor(prisma: PrismaService);
    summary(user: {
        userId: string;
    }): Promise<{
        id: string;
        itemsSaved: number;
        co2AvoidedKg: number;
        userId: string;
    } | {
        itemsSaved: number;
        co2AvoidedKg: number;
    }>;
}
