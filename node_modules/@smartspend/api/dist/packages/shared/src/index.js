"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RefreshSchema = exports.CompareQuerySchema = exports.ReceiptParseTextSchema = exports.PantryItemCreateSchema = exports.TransactionCreateSchema = exports.TransactionItemInputSchema = exports.BudgetUpdateSchema = exports.LoginSchema = exports.RegisterSchema = exports.DateStringSchema = exports.BudgetMonthSchema = void 0;
const zod_1 = require("zod");
exports.BudgetMonthSchema = zod_1.z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/);
exports.DateStringSchema = zod_1.z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
exports.RegisterSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(8)
});
exports.LoginSchema = exports.RegisterSchema;
exports.BudgetUpdateSchema = zod_1.z.object({
    month: exports.BudgetMonthSchema,
    amount: zod_1.z.number().nonnegative()
});
exports.TransactionItemInputSchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    qty: zod_1.z.number().int().positive(),
    price: zod_1.z.number().nonnegative(),
    category: zod_1.z.string().min(1),
    expiryDate: exports.DateStringSchema.nullable().optional()
});
exports.TransactionCreateSchema = zod_1.z.object({
    store: zod_1.z.string().min(1),
    date: exports.DateStringSchema,
    total: zod_1.z.number().nonnegative(),
    category: zod_1.z.string().min(1),
    items: zod_1.z.array(exports.TransactionItemInputSchema).nonempty()
});
exports.PantryItemCreateSchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    qty: zod_1.z.number().int().positive(),
    category: zod_1.z.string().min(1),
    expiryDate: exports.DateStringSchema
});
exports.ReceiptParseTextSchema = zod_1.z.object({
    store: zod_1.z.string().min(1),
    text: zod_1.z.string().min(1)
});
exports.CompareQuerySchema = zod_1.z.object({
    item: zod_1.z.string().min(1)
});
exports.RefreshSchema = zod_1.z.object({
    refreshToken: zod_1.z.string().min(1)
});
//# sourceMappingURL=index.js.map