import { Controller, Post, UseGuards } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/current-user.decorator';

@Controller('demo')
@UseGuards(JwtAuthGuard)
export class DemoController {
  constructor(private readonly prisma: PrismaService) {}

  @Post('seed')
  async seed(@CurrentUser() user: { userId: string }) {
    const now = new Date();
    const monthYYYYMM = `${now.getUTCFullYear()}${(now.getUTCMonth() + 1)
      .toString()
      .padStart(2, '0')}`;

    await this.prisma.$transaction(async (tx) => {
      await tx.transaction.deleteMany({ where: { userId: user.userId } });
      await tx.pantryItem.deleteMany({ where: { userId: user.userId } });

      await tx.budget.upsert({
        where: {
          Budget_user_month_unique: {
            userId: user.userId,
            monthYYYYMM
          }
        },
        create: {
          userId: user.userId,
          monthYYYYMM,
          amount: 600
        },
        update: {
          amount: 600
        }
      });

      const transaction = await tx.transaction.create({
        data: {
          userId: user.userId,
          store: 'NTUC FairPrice',
          date: now,
          total: 45.5,
          category: 'Groceries',
          items: {
            create: [
              {
                name: 'Rice 5kg',
                qty: 1,
                price: 10,
                category: 'Staples'
              },
              {
                name: 'Chicken Breast',
                qty: 2,
                price: 6.5,
                category: 'Meat'
              },
              {
                name: 'Broccoli',
                qty: 3,
                price: 2,
                category: 'Vegetables'
              }
            ]
          }
        }
      });

      const threeDays = 3 * 24 * 60 * 60 * 1000;
      await tx.pantryItem.createMany({
        data: [
          {
            userId: user.userId,
            name: 'Milk 1L',
            qty: 2,
            category: 'Dairy',
            expiryDate: new Date(now.getTime() + threeDays)
          },
          {
            userId: user.userId,
            name: 'Yogurt',
            qty: 4,
            category: 'Dairy',
            expiryDate: new Date(now.getTime() + 2 * threeDays)
          }
        ]
      });

      await tx.impactStat.upsert({
        where: { userId: user.userId },
        update: {},
        create: {
          userId: user.userId,
          itemsSaved: 0,
          co2AvoidedKg: 0
        }
      });
    });

    return { success: true };
  }
}

