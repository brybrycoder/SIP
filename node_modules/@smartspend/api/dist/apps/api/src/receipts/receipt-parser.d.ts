export type ParsedReceiptLine = {
    name: string;
    qty: number;
    price: number;
    expiryDate?: string | null;
};
export type ParsedReceiptResult = {
    lines: ParsedReceiptLine[];
    skipped: string[];
};
export declare function parseReceiptText(text: string): ParsedReceiptResult;
