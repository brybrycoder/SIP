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

function tryDashFormat(rawLine: string): ParsedReceiptLine | null {
  const line = rawLine.trim();
  const partsRaw = line
    .split(/\s*-\s*/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
  const parts =
    partsRaw.length > 3 ? [partsRaw[0], partsRaw[1], partsRaw[2], partsRaw.slice(3).join('-')] : partsRaw;
  if (parts.length < 2) {
    return null;
  }
  const [namePart, qtyPart, pricePart, expiryPart] = parts;
  const name = namePart;
  const qty = qtyPart ? Number(qtyPart) : 1;
  const price = pricePart ? Number(pricePart) : Number.NaN;
  if (!name || Number.isNaN(qty) || qty <= 0 || Number.isNaN(price) || price < 0) {
    return null;
  }
  let expiryDate: string | null | undefined;
  if (expiryPart) {
    const trimmed = expiryPart.trim();
    const match = trimmed.match(/^(\d{4}-\d{2}-\d{2})/);
    if (match) {
      expiryDate = match[1];
    } else {
      expiryDate = null;
    }
  }
  return { name, qty, price, expiryDate };
}

function tryFlexibleFormat(rawLine: string): ParsedReceiptLine | null {
  let working = rawLine.trim();
  if (!working) {
    return null;
  }
  let expiryDate: string | null | undefined;
  const dateMatch = working.match(/(\d{4}-\d{2}-\d{2})/);
  if (dateMatch) {
    expiryDate = dateMatch[1];
    working = (working.slice(0, dateMatch.index) + working.slice((dateMatch.index ?? 0) + dateMatch[0].length)).trim();
  }
  const numberMatches = Array.from(working.matchAll(/\d+(\.\d+)?/g));
  if (numberMatches.length === 0) {
    return null;
  }
  const priceMatch = numberMatches[numberMatches.length - 1];
  const price = Number(priceMatch[0]);
  if (Number.isNaN(price) || price < 0) {
    return null;
  }
  const qtyMatch = numberMatches.length > 1 ? numberMatches[numberMatches.length - 2] : null;
  const qty = qtyMatch ? Number(qtyMatch[0]) : 1;
  if (Number.isNaN(qty) || qty <= 0) {
    return null;
  }
  const firstNumber = numberMatches[0];
  const name = working.slice(0, firstNumber.index ?? 0).trim();
  if (!name) {
    return null;
  }
  return { name, qty, price, expiryDate };
}

export function parseReceiptText(text: string): ParsedReceiptResult {
  const lines: ParsedReceiptLine[] = [];
  const skipped: string[] = [];

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) {
      continue;
    }
    const dashParsed = tryDashFormat(rawLine);
    const parsed = dashParsed ?? tryFlexibleFormat(rawLine);
    if (!parsed) {
      skipped.push(rawLine);
      continue;
    }
    lines.push(parsed);
  }

  return { lines, skipped };
}
