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
exports.ReceiptsController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const path_1 = require("path");
const prisma_service_1 = require("../prisma.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const current_user_decorator_1 = require("../common/current-user.decorator");
const shared_1 = require("@smartspend/shared");
const receipt_parser_1 = require("./receipt-parser");
const ocr_service_1 = require("./ocr.service");
let ReceiptsController = class ReceiptsController {
    prisma;
    ocr;
    constructor(prisma, ocr) {
        this.prisma = prisma;
        this.ocr = ocr;
    }
    async upload(user, file, store) {
        if (!file) {
            return { success: false, message: 'No file uploaded' };
        }
        const receipt = await this.prisma.receipt.create({
            data: {
                userId: user.userId,
                imagePath: file.path
            }
        });
        const text = await this.ocr.extractText(file.path);
        const result = (0, receipt_parser_1.parseReceiptText)(text);
        return {
            success: true,
            receipt,
            ocrText: text,
            lines: result.lines,
            skipped: result.skipped
        };
    }
    async parseText(user, body) {
        const parsed = shared_1.ReceiptParseTextSchema.parse(body);
        const result = (0, receipt_parser_1.parseReceiptText)(parsed.text);
        return {
            success: true,
            lines: result.lines,
            skipped: result.skipped
        };
    }
    async confirm(user, body) {
        const { store, items } = body;
        const now = new Date();
        const transaction = await this.prisma.transaction.create({
            data: {
                userId: user.userId,
                store: store ?? 'Unknown store',
                date: now,
                total: items.reduce((sum, l) => sum + l.price * l.qty, 0),
                category: 'Groceries',
                items: {
                    create: items.map((line) => ({
                        name: line.name,
                        qty: line.qty,
                        price: line.price,
                        category: 'Groceries',
                        expiryDate: line.expiryDate ? new Date(line.expiryDate) : null
                    }))
                }
            }
        });
        const pantryCreates = items
            .filter((l) => l.expiryDate)
            .map((line) => this.prisma.pantryItem.create({
            data: {
                userId: user.userId,
                name: line.name,
                qty: line.qty,
                category: 'Groceries',
                expiryDate: new Date(line.expiryDate)
            }
        }));
        const pantryItems = await this.prisma.$transaction(pantryCreates);
        return {
            success: true,
            createdTransactionId: transaction.id,
            createdPantryItemIds: pantryItems.map((p) => p.id)
        };
    }
    async list(user) {
        const receipts = await this.prisma.receipt.findMany({
            where: { userId: user.userId },
            orderBy: { createdAt: 'desc' }
        });
        return receipts;
    }
};
exports.ReceiptsController = ReceiptsController;
__decorate([
    (0, common_1.Post)('upload'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', {
        storage: (0, multer_1.diskStorage)({
            destination: (req, file, cb) => {
                cb(null, process.env.UPLOAD_DIR ?? './uploads');
            },
            filename: (req, file, cb) => {
                const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
                cb(null, unique + (0, path_1.extname)(file.originalname));
            }
        })
    })),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.UploadedFile)()),
    __param(2, (0, common_1.Body)('store')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, String]),
    __metadata("design:returntype", Promise)
], ReceiptsController.prototype, "upload", null);
__decorate([
    (0, common_1.Post)('parseText'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ReceiptsController.prototype, "parseText", null);
__decorate([
    (0, common_1.Post)('confirm'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ReceiptsController.prototype, "confirm", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ReceiptsController.prototype, "list", null);
exports.ReceiptsController = ReceiptsController = __decorate([
    (0, common_1.Controller)('receipts'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        ocr_service_1.OcrService])
], ReceiptsController);
//# sourceMappingURL=receipts.controller.js.map