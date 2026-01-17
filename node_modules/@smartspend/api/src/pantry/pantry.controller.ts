import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/current-user.decorator';
import { PantryItemCreateSchema } from '@smartspend/shared';

@Controller('pantry')
@UseGuards(JwtAuthGuard)
export class PantryController {
  constructor(private readonly prisma: PrismaService) {}

  @Post()
  async create(
    @CurrentUser() user: { userId: string },
    @Body() body: unknown
  ) {
    const parsed = PantryItemCreateSchema.parse(body);
    const item = await this.prisma.pantryItem.create({
      data: {
        userId: user.userId,
        name: parsed.name,
        qty: parsed.qty,
        category: parsed.category,
        expiryDate: new Date(parsed.expiryDate)
      }
    });
    return item;
  }

  @Get()
  async list(@CurrentUser() user: { userId: string }) {
    const items = await this.prisma.pantryItem.findMany({
      where: { userId: user.userId },
      orderBy: { expiryDate: 'asc' }
    });
    return items;
  }

  @Get('upcoming')
  async upcoming(
    @CurrentUser() user: { userId: string },
    @Query('days') days?: string
  ) {
    const d = days ? Number(days) : 3;
    const now = new Date();
    const limit = new Date(now.getTime() + d * 24 * 60 * 60 * 1000);
    const items = await this.prisma.pantryItem.findMany({
      where: {
        userId: user.userId,
        expiryDate: {
          gte: now,
          lte: limit
        }
      },
      orderBy: { expiryDate: 'asc' }
    });
    return items;
  }

  @Post(':id/consume')
  async consume(
    @CurrentUser() user: { userId: string },
    @Param('id') id: string
  ) {
    const item = await this.prisma.pantryItem.findFirst({
      where: { id, userId: user.userId }
    });
    if (!item) {
      return { success: false, message: 'Item not found' };
    }
    const now = new Date();
    const beforeExpiry = now <= item.expiryDate;

    await this.prisma.$transaction(async (tx) => {
      await tx.pantryItem.delete({ where: { id: item.id } });
      if (beforeExpiry) {
        await tx.impactStat.upsert({
          where: { userId: user.userId },
          update: {
            itemsSaved: { increment: 1 },
            co2AvoidedKg: { increment: 0.3 }
          },
          create: {
            userId: user.userId,
            itemsSaved: 1,
            co2AvoidedKg: 0.3
          }
        });
      }
    });

    return {
      success: true,
      beforeExpiry
    };
  }
}

