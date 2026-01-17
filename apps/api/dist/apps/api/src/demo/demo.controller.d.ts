import { PrismaService } from '../prisma.service';
export declare class DemoController {
    private readonly prisma;
    constructor(prisma: PrismaService);
    seed(user: {
        userId: string;
    }): Promise<{
        success: boolean;
    }>;
}
