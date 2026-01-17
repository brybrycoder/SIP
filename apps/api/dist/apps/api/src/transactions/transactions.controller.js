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
exports.TransactionsController = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const current_user_decorator_1 = require("../common/current-user.decorator");
const shared_1 = require("@smartspend/shared");
let TransactionsController = class TransactionsController {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(user, body) {
        const parsed = shared_1.TransactionCreateSchema.parse(body);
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
    async list(user, from, to, category) {
        const where = { userId: user.userId };
        if (from) {
            shared_1.DateStringSchema.parse(from);
            where.date = { ...(where.date ?? {}), gte: new Date(from) };
        }
        if (to) {
            shared_1.DateStringSchema.parse(to);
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
    async summary(user, month) {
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
        const spendByCategory = {};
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
};
exports.TransactionsController = TransactionsController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], TransactionsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Query)('from')),
    __param(2, (0, common_1.Query)('to')),
    __param(3, (0, common_1.Query)('category')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String]),
    __metadata("design:returntype", Promise)
], TransactionsController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('summary'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Query)('month')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], TransactionsController.prototype, "summary", null);
exports.TransactionsController = TransactionsController = __decorate([
    (0, common_1.Controller)('transactions'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TransactionsController);
//# sourceMappingURL=transactions.controller.js.map