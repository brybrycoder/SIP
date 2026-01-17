import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CompareQuerySchema } from '@smartspend/shared';

const STORES = ['NTUC FairPrice', 'Sheng Siong', 'Cold Storage', 'Giant', 'Prime'] as const;

@Controller('compare')
@UseGuards(JwtAuthGuard)
export class CompareController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  async compare(@Query('item') item: string) {
    const parsed = CompareQuerySchema.parse({ item });
    
    try {
      // 1. Try exact match
      let product = await this.prisma.product.findFirst({
        where: { name: { equals: parsed.item, mode: 'insensitive' } },
        include: { storePrices: true }
      });

      // 2. Try partial match
      if (!product) {
        product = await this.prisma.product.findFirst({
          where: { name: { contains: parsed.item, mode: 'insensitive' } },
          include: { storePrices: true }
        });
      }

      if (product) {
        const best = product.storePrices.reduce((min, p) => (p.price < min.price ? p : min), product.storePrices[0]);
        return {
          item: product.name,
          bestPriceStore: best.store,
          bestPrice: best.price,
          prices: product.storePrices.map(p => ({ store: p.store, price: p.price })),
          isEstimate: false
        };
      }
    } catch (e) {
      console.warn('Product table lookup failed (likely missing migration), falling back to estimates.', e);
    }

    // 3. Fallback to mock data if not found or DB error
    const basePrice = 2.5;
    const prices = STORES.map((store, index) => ({
      store,
      price: Number((basePrice + index * 0.2).toFixed(2))
    }));
    const best = prices.reduce((min, p) => (p.price < min.price ? p : min), prices[0]);
    return {
      item: parsed.item,
      bestPriceStore: best.store,
      bestPrice: best.price,
      prices,
      isEstimate: true
    };
  }
}

