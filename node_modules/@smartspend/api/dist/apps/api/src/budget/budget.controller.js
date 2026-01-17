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
exports.BudgetController = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const current_user_decorator_1 = require("../common/current-user.decorator");
const shared_1 = require("@smartspend/shared");
let BudgetController = class BudgetController {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getCurrent(user, month) {
        const parsedMonth = shared_1.BudgetMonthSchema.parse(month);
        const existing = await this.prisma.budget.findFirst({
            where: {
                userId: user.userId,
                monthYYYYMM: parsedMonth.replace('-', '')
            }
        });
        return existing ?? null;
    }
    async upsertCurrent(user, body) {
        const parsed = shared_1.BudgetUpdateSchema.parse(body);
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
};
exports.BudgetController = BudgetController;
__decorate([
    (0, common_1.Get)('current'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Query)('month')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], BudgetController.prototype, "getCurrent", null);
__decorate([
    (0, common_1.Put)('current'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], BudgetController.prototype, "upsertCurrent", null);
exports.BudgetController = BudgetController = __decorate([
    (0, common_1.Controller)('budget'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BudgetController);
//# sourceMappingURL=budget.controller.js.map