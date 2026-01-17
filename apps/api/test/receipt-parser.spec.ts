import { parseReceiptText } from '../src/receipts/receipt-parser';

describe('parseReceiptText', () => {
  it('parses well-formed lines', () => {
    const text = `
Milk - 2 - 3.5 - 2025-01-01
Eggs - 1 - 5
`;
    const result = parseReceiptText(text);
    expect(result.lines).toHaveLength(2);
    expect(result.skipped).toHaveLength(0);
    expect(result.lines[0]).toEqual({
      name: 'Milk',
      qty: 2,
      price: 3.5,
      expiryDate: '2025-01-01'
    });
    expect(result.lines[1].name).toBe('Eggs');
    expect(result.lines[1].expiryDate).toBeUndefined();
  });

  it('skips invalid lines and trims whitespace', () => {
    const text = `
  Bread   - 1 - 2.2
InvalidLine
Juice-2-4.0-2025-05-10
`;
    const result = parseReceiptText(text);
    expect(result.lines).toHaveLength(2);
    expect(result.skipped).toContain('InvalidLine');
    expect(result.lines[0].name).toBe('Bread');
    expect(result.lines[1].name).toBe('Juice');
  });
});

