import { Controller, Get, UseGuards } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/current-user.decorator';

@Controller('impact')
@UseGuards(JwtAuthGuard)
export class ImpactController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('summary')
  async summary(@CurrentUser() user: { userId: string }) {
    const impact = await this.prisma.impactStat.findUnique({
      where: { userId: user.userId }
    });
    return (
      impact ?? {
        itemsSaved: 0,
        co2AvoidedKg: 0
      }
    );
  }
}

