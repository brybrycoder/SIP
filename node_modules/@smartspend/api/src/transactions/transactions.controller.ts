import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/current-user.decorator';
import { DateStringSchema, TransactionCreateSchema } from '@smartspend/shared';

@Controller('transactions')
@UseGuards(JwtAuthGuard)
export class TransactionsController {
  constructor(private readonly prisma: PrismaService) {}

  @Post()
  async create(
    @CurrentUser() user: { userId: string },
    @Body() body: unknown
  ) {
    const parsed = TransactionCreateSchema.parse(body);
    const date = new Date(parsed.date);
    const transaction = await this.prisma.transaction.create({
      data: {
        userId: user.userId,
        store: parsed.store,
        date,
        total: parsed.total,
        category: parsed.category,
        items: {
          create: parsed.items.map((item) => ({
            name: item.name,
            qty: item.qty,
            price: item.price,
            category: item.category,
            expiryDate: item.expiryDate ? new Date(item.expiryDate) : null
          }))
        }
      },
      include: {
        items: true
      }
    });
    return transaction;
  }

  @Get()
  async list(
    @CurrentUser() user: { userId: string },
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('category') category?: string
  ) {
    const where: any = { userId: user.userId };
    if (from) {
      DateStringSchema.parse(from);
      where.date = { ...(where.date ?? {}), gte: new Date(from) };
    }
    if (to) {
      DateStringSchema.parse(to);
      where.date = { ...(where.date ?? {}), lte: new Date(to) };
    }
    if (category) {
      where.category = category;
    }
    const transactions = await this.prisma.transaction.findMany({
      where,
      orderBy: { date: 'desc' },
      include: { items: true }
    });
    return transactions;
  }

  @Get('summary')
  async summary(
    @CurrentUser() user: { userId: string },
    @Query('month') month: string
  ) {
    const monthKey = month.replace('-', '');
    const year = Number(monthKey.slice(0, 4));
    const monthNum = Number(monthKey.slice(4));
    const from = new Date(Date.UTC(year, monthNum - 1, 1));
    const to = new Date(Date.UTC(year, monthNum, 0, 23, 59, 59, 999));

    const transactions = await this.prisma.transaction.findMany({
      where: {
        userId: user.userId,
        date: {
          gte: from,
          lte: to
        }
      },
      include: { items: true }
    });

    const totalSpend = transactions.reduce((sum, t) => sum + t.total, 0);
    const spendByCategory: Record<string, number> = {};
    for (const t of transactions) {
      spendByCategory[t.category] = (spendByCategory[t.category] ?? 0) + t.total;
    }

    const monthYYYYMM = `${year}${monthNum.toString().padStart(2, '0')}`;
    const budget = await this.prisma.budget.findFirst({
      where: { userId: user.userId, monthYYYYMM }
    });
    const budgetAmount = budget?.amount ?? 0;
    const percentOfBudget = budgetAmount > 0 ? (totalSpend / budgetAmount) * 100 : null;

    return {
      totalSpend,
      spendByCategory,
      budgetAmount,
      percentOfBudget
    };
  }
}

