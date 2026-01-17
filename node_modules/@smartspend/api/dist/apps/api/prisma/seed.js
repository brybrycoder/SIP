"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    const products = [
        {
            name: 'Meiji Fresh Milk 2L',
            category: 'Dairy',
            prices: [
                { store: 'NTUC FairPrice', price: 6.35 },
                { store: 'Cold Storage', price: 6.50 },
                { store: 'Sheng Siong', price: 5.95 },
                { store: 'Giant', price: 6.20 },
            ]
        },
        {
            name: 'Marigold HL Milk 1L',
            category: 'Dairy',
            prices: [
                { store: 'NTUC FairPrice', price: 3.30 },
                { store: 'Cold Storage', price: 3.55 },
                { store: 'Sheng Siong', price: 2.95 },
                { store: 'Giant', price: 3.10 },
            ]
        },
        {
            name: 'Farm Fresh Eggs (30s)',
            category: 'Dairy',
            prices: [
                { store: 'NTUC FairPrice', price: 7.20 },
                { store: 'Cold Storage', price: 8.50 },
                { store: 'Sheng Siong', price: 6.80 },
                { store: 'Prime', price: 6.50 },
            ]
        },
        {
            name: 'Chew\'s Fresh Eggs (10s)',
            category: 'Dairy',
            prices: [
                { store: 'NTUC FairPrice', price: 3.45 },
                { store: 'Cold Storage', price: 3.80 },
                { store: 'Sheng Siong', price: 3.15 },
                { store: 'Giant', price: 3.30 },
            ]
        },
        {
            name: 'Kraft Cheddar Cheese 250g',
            category: 'Dairy',
            prices: [
                { store: 'NTUC FairPrice', price: 5.85 },
                { store: 'Cold Storage', price: 6.20 },
                { store: 'Sheng Siong', price: 5.50 },
            ]
        },
        {
            name: 'Yogurt Tub 500g',
            category: 'Dairy',
            prices: [
                { store: 'NTUC FairPrice', price: 4.50 },
                { store: 'Cold Storage', price: 5.20 },
                { store: 'Sheng Siong', price: 4.20 },
            ]
        },
        {
            name: 'Royal Umbrella Thai Hom Mali Rice 5kg',
            category: 'Staples',
            prices: [
                { store: 'NTUC FairPrice', price: 16.80 },
                { store: 'Cold Storage', price: 17.50 },
                { store: 'Sheng Siong', price: 15.90 },
                { store: 'Giant', price: 16.20 },
            ]
        },
        {
            name: 'SongHe Fragrant Rice 5kg',
            category: 'Staples',
            prices: [
                { store: 'NTUC FairPrice', price: 15.50 },
                { store: 'Cold Storage', price: 16.20 },
                { store: 'Sheng Siong', price: 14.80 },
            ]
        },
        {
            name: 'Gardenia Enriched White Bread 400g',
            category: 'Bakery',
            prices: [
                { store: 'NTUC FairPrice', price: 2.60 },
                { store: 'Cold Storage', price: 2.60 },
                { store: 'Sheng Siong', price: 2.60 },
                { store: '7-Eleven', price: 2.80 },
            ]
        },
        {
            name: 'Sunshine Wholemeal Bread',
            category: 'Bakery',
            prices: [
                { store: 'NTUC FairPrice', price: 2.80 },
                { store: 'Cold Storage', price: 2.90 },
                { store: 'Sheng Siong', price: 2.70 },
            ]
        },
        {
            name: 'Naturel Canola Oil 2L',
            category: 'Pantry',
            prices: [
                { store: 'NTUC FairPrice', price: 9.80 },
                { store: 'Cold Storage', price: 10.50 },
                { store: 'Sheng Siong', price: 9.20 },
                { store: 'Giant', price: 9.50 },
            ]
        },
        {
            name: 'Knife Brand Cooking Oil 2L',
            category: 'Pantry',
            prices: [
                { store: 'NTUC FairPrice', price: 7.50 },
                { store: 'Cold Storage', price: 8.20 },
                { store: 'Sheng Siong', price: 6.90 },
            ]
        },
        {
            name: 'Fresh Chicken Breast 500g',
            category: 'Meat',
            prices: [
                { store: 'NTUC FairPrice', price: 6.80 },
                { store: 'Cold Storage', price: 8.20 },
                { store: 'Sheng Siong', price: 6.20 },
                { store: 'Giant', price: 6.50 },
            ]
        },
        {
            name: 'Minced Pork 300g',
            category: 'Meat',
            prices: [
                { store: 'NTUC FairPrice', price: 4.50 },
                { store: 'Cold Storage', price: 5.50 },
                { store: 'Sheng Siong', price: 3.90 },
            ]
        },
        {
            name: 'Salmon Fillet 200g',
            category: 'Seafood',
            prices: [
                { store: 'NTUC FairPrice', price: 9.90 },
                { store: 'Cold Storage', price: 12.50 },
                { store: 'Sheng Siong', price: 9.50 },
            ]
        },
        {
            name: 'Grey Prawns 500g',
            category: 'Seafood',
            prices: [
                { store: 'NTUC FairPrice', price: 12.00 },
                { store: 'Cold Storage', price: 14.50 },
                { store: 'Sheng Siong', price: 10.80 },
            ]
        },
        {
            name: 'Australian Broccoli (per head)',
            category: 'Vegetables',
            prices: [
                { store: 'NTUC FairPrice', price: 1.80 },
                { store: 'Cold Storage', price: 2.50 },
                { store: 'Sheng Siong', price: 1.50 },
                { store: 'Giant', price: 1.60 },
            ]
        },
        {
            name: 'Local Spinach 200g',
            category: 'Vegetables',
            prices: [
                { store: 'NTUC FairPrice', price: 1.20 },
                { store: 'Cold Storage', price: 1.80 },
                { store: 'Sheng Siong', price: 0.90 },
            ]
        },
        {
            name: 'Red Apples (Pack of 5)',
            category: 'Fruits',
            prices: [
                { store: 'NTUC FairPrice', price: 4.95 },
                { store: 'Cold Storage', price: 6.50 },
                { store: 'Sheng Siong', price: 4.50 },
            ]
        },
        {
            name: 'Cavendish Bananas (bunch)',
            category: 'Fruits',
            prices: [
                { store: 'NTUC FairPrice', price: 2.65 },
                { store: 'Cold Storage', price: 3.20 },
                { store: 'Sheng Siong', price: 2.40 },
            ]
        },
        {
            name: 'Coca-Cola Original 1.5L',
            category: 'Beverages',
            prices: [
                { store: 'NTUC FairPrice', price: 2.40 },
                { store: 'Cold Storage', price: 2.60 },
                { store: 'Sheng Siong', price: 2.10 },
                { store: '7-Eleven', price: 3.20 },
            ]
        },
        {
            name: 'Nescafe Coffee 3-in-1 (30s)',
            category: 'Beverages',
            prices: [
                { store: 'NTUC FairPrice', price: 6.15 },
                { store: 'Cold Storage', price: 6.80 },
                { store: 'Sheng Siong', price: 5.80 },
            ]
        },
        {
            name: 'Calbee Potato Chips 80g',
            category: 'Snacks',
            prices: [
                { store: 'NTUC FairPrice', price: 1.60 },
                { store: 'Cold Storage', price: 1.80 },
                { store: 'Sheng Siong', price: 1.50 },
            ]
        },
        {
            name: 'Oreo Biscuits 133g',
            category: 'Snacks',
            prices: [
                { store: 'NTUC FairPrice', price: 1.35 },
                { store: 'Cold Storage', price: 1.50 },
                { store: 'Sheng Siong', price: 1.20 },
            ]
        },
        {
            name: 'Maggi Chilli Sauce 320g',
            category: 'Condiments',
            prices: [
                { store: 'NTUC FairPrice', price: 2.10 },
                { store: 'Cold Storage', price: 2.35 },
                { store: 'Sheng Siong', price: 1.95 },
            ]
        },
        {
            name: 'Kikkoman Soy Sauce 600ml',
            category: 'Condiments',
            prices: [
                { store: 'NTUC FairPrice', price: 5.90 },
                { store: 'Cold Storage', price: 6.50 },
                { store: 'Sheng Siong', price: 5.50 },
            ]
        },
        {
            name: 'Nissin Instant Noodles (5 pack)',
            category: 'Pantry',
            prices: [
                { store: 'NTUC FairPrice', price: 3.85 },
                { store: 'Cold Storage', price: 4.20 },
                { store: 'Sheng Siong', price: 3.60 },
            ]
        },
        {
            name: 'Kleenex Toilet Paper (10 rolls)',
            category: 'Household',
            prices: [
                { store: 'NTUC FairPrice', price: 7.95 },
                { store: 'Cold Storage', price: 8.50 },
                { store: 'Sheng Siong', price: 7.50 },
            ]
        },
        {
            name: 'Dynamo Laundry Detergent 3L',
            category: 'Household',
            prices: [
                { store: 'NTUC FairPrice', price: 11.50 },
                { store: 'Cold Storage', price: 13.90 },
                { store: 'Sheng Siong', price: 10.80 },
                { store: 'Giant', price: 11.20 },
            ]
        }
    ];
    for (const p of products) {
        const product = await prisma.product.create({
            data: {
                name: p.name,
                category: p.category,
                storePrices: {
                    create: p.prices
                }
            }
        });
        console.log(`Created product: ${product.name}`);
    }
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map