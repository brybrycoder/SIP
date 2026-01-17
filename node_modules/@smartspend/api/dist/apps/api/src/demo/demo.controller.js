"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DemoController = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const current_user_decorator_1 = require("../common/current-user.decorator");
let DemoController = class DemoController {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async seed(user) {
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
};
exports.DemoController = DemoController;
__decorate([
    (0, common_1.Post)('seed'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DemoController.prototype, "seed", null);
exports.DemoController = DemoController = __decorate([
    (0, common_1.Controller)('demo'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DemoController);
//# sourceMappingURL=demo.controller.js.map