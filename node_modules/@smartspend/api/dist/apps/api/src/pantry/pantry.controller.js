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
exports.PantryController = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const current_user_decorator_1 = require("../common/current-user.decorator");
const shared_1 = require("@smartspend/shared");
let PantryController = class PantryController {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(user, body) {
        const parsed = shared_1.PantryItemCreateSchema.parse(body);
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
    async list(user) {
        const items = await this.prisma.pantryItem.findMany({
            where: { userId: user.userId },
            orderBy: { expiryDate: 'asc' }
        });
        return items;
    }
    async upcoming(user, days) {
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
    async consume(user, id) {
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
};
exports.PantryController = PantryController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], PantryController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PantryController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('upcoming'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Query)('days')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], PantryController.prototype, "upcoming", null);
__decorate([
    (0, common_1.Post)(':id/consume'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], PantryController.prototype, "consume", null);
exports.PantryController = PantryController = __decorate([
    (0, common_1.Controller)('pantry'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PantryController);
//# sourceMappingURL=pantry.controller.js.map