import { z } from 'zod';

export const BudgetMonthSchema = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/);

export const DateStringSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

export const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const LoginSchema = RegisterSchema;

export const BudgetUpdateSchema = z.object({
  month: BudgetMonthSchema,
  amount: z.number().nonnegative()
});

export const TransactionItemInputSchema = z.object({
  name: z.string().min(1),
  qty: z.number().int().positive(),
  price: z.number().nonnegative(),
  category: z.string().min(1),
  expiryDate: DateStringSchema.nullable().optional()
});

export const TransactionCreateSchema = z.object({
  store: z.string().min(1),
  date: DateStringSchema,
  total: z.number().nonnegative(),
  category: z.string().min(1),
  items: z.array(TransactionItemInputSchema).nonempty()
});

export const PantryItemCreateSchema = z.object({
  name: z.string().min(1),
  qty: z.number().int().positive(),
  category: z.string().min(1),
  expiryDate: DateStringSchema
});

export const ReceiptParseTextSchema = z.object({
  store: z.string().min(1),
  text: z.string().min(1)
});

export const CompareQuerySchema = z.object({
  item: z.string().min(1)
});

export const RefreshSchema = z.object({
  refreshToken: z.string().min(1)
});

export type RegisterInput = z.infer<typeof RegisterSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
export type BudgetUpdateInput = z.infer<typeof BudgetUpdateSchema>;
export type TransactionItemInput = z.infer<typeof TransactionItemInputSchema>;
export type TransactionCreateInput = z.infer<typeof TransactionCreateSchema>;
export type PantryItemCreateInput = z.infer<typeof PantryItemCreateSchema>;
export type ReceiptParseTextInput = z.infer<typeof ReceiptParseTextSchema>;
export type CompareQueryInput = z.infer<typeof CompareQuerySchema>;
export type RefreshInput = z.infer<typeof RefreshSchema>;
