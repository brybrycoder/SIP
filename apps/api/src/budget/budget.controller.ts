import { Controller, Get, Put, Query, Body, UseGuards } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/current-user.decorator';
import { BudgetMonthSchema, BudgetUpdateSchema } from '@smartspend/shared';

@Controller('budget')
@UseGuards(JwtAuthGuard)
export class BudgetController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('current')
  async getCurrent(
    @CurrentUser() user: { userId: string },
    @Query('month') month: string
  ) {
    const parsedMonth = BudgetMonthSchema.parse(month);
    const existing = await this.prisma.budget.findFirst({
      where: {
        userId: user.userId,
        monthYYYYMM: parsedMonth.replace('-', '')
      }
    });
    return existing ?? null;
  }

  @Put('current')
  async upsertCurrent(
    @CurrentUser() user: { userId: string },
    @Body() body: unknown
  ) {
    const parsed = BudgetUpdateSchema.parse(body);
    const monthKey = parsed.month.replace('-', '');
    const budget = await this.prisma.budget.upsert({
      where: {
        Budget_user_month_unique: {
          userId: user.userId,
          monthYYYYMM: monthKey
        }
      },
      update: {
        amount: parsed.amount
      },
      create: {
        userId: user.userId,
        monthYYYYMM: monthKey,
        amount: parsed.amount
      }
    });
    return budget;
  }
}
