import { z } from 'zod';
export declare const BudgetMonthSchema: z.ZodString;
export declare const DateStringSchema: z.ZodString;
export declare const RegisterSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
}, {
    email: string;
    password: string;
}>;
export declare const LoginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
}, {
    email: string;
    password: string;
}>;
export declare const BudgetUpdateSchema: z.ZodObject<{
    month: z.ZodString;
    amount: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    month: string;
    amount: number;
}, {
    month: string;
    amount: number;
}>;
export declare const TransactionItemInputSchema: z.ZodObject<{
    name: z.ZodString;
    qty: z.ZodNumber;
    price: z.ZodNumber;
    category: z.ZodString;
    expiryDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    name: string;
    qty: number;
    price: number;
    category: string;
    expiryDate?: string | null | undefined;
}, {
    name: string;
    qty: number;
    price: number;
    category: string;
    expiryDate?: string | null | undefined;
}>;
export declare const TransactionCreateSchema: z.ZodObject<{
    store: z.ZodString;
    date: z.ZodString;
    total: z.ZodNumber;
    category: z.ZodString;
    items: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        qty: z.ZodNumber;
        price: z.ZodNumber;
        category: z.ZodString;
        expiryDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        qty: number;
        price: number;
        category: string;
        expiryDate?: string | null | undefined;
    }, {
        name: string;
        qty: number;
        price: number;
        category: string;
        expiryDate?: string | null | undefined;
    }>, "atleastone">;
}, "strip", z.ZodTypeAny, {
    category: string;
    store: string;
    date: string;
    total: number;
    items: [{
        name: string;
        qty: number;
        price: number;
        category: string;
        expiryDate?: string | null | undefined;
    }, ...{
        name: string;
        qty: number;
        price: number;
        category: string;
        expiryDate?: string | null | undefined;
    }[]];
}, {
    category: string;
    store: string;
    date: string;
    total: number;
    items: [{
        name: string;
        qty: number;
        price: number;
        category: string;
        expiryDate?: string | null | undefined;
    }, ...{
        name: string;
        qty: number;
        price: number;
        category: string;
        expiryDate?: string | null | undefined;
    }[]];
}>;
export declare const PantryItemCreateSchema: z.ZodObject<{
    name: z.ZodString;
    qty: z.ZodNumber;
    category: z.ZodString;
    expiryDate: z.ZodString;
}, "strip", z.ZodTypeAny, {
    name: string;
    qty: number;
    category: string;
    expiryDate: string;
}, {
    name: string;
    qty: number;
    category: string;
    expiryDate: string;
}>;
export declare const ReceiptParseTextSchema: z.ZodObject<{
    store: z.ZodString;
    text: z.ZodString;
}, "strip", z.ZodTypeAny, {
    store: string;
    text: string;
}, {
    store: string;
    text: string;
}>;
export declare const CompareQuerySchema: z.ZodObject<{
    item: z.ZodString;
}, "strip", z.ZodTypeAny, {
    item: string;
}, {
    item: string;
}>;
export declare const RefreshSchema: z.ZodObject<{
    refreshToken: z.ZodString;
}, "strip", z.ZodTypeAny, {
    refreshToken: string;
}, {
    refreshToken: string;
}>;
export type RegisterInput = z.infer<typeof RegisterSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
export type BudgetUpdateInput = z.infer<typeof BudgetUpdateSchema>;
export type TransactionItemInput = z.infer<typeof TransactionItemInputSchema>;
export type TransactionCreateInput = z.infer<typeof TransactionCreateSchema>;
export type PantryItemCreateInput = z.infer<typeof PantryItemCreateSchema>;
export type ReceiptParseTextInput = z.infer<typeof ReceiptParseTextSchema>;
export type CompareQueryInput = z.infer<typeof CompareQuerySchema>;
export type RefreshInput = z.infer<typeof RefreshSchema>;
