# SmartSpend+

SmartSpend+ is a Singapore-focused household grocery budgeting and food waste reduction application.

## Features

- **Expense Tracking**: Track grocery spending against a monthly budget.
- **Receipt Scanning**: Upload receipt images or paste text to automatically categorize items and detect expiry dates.
- **Pantry Management**: Track item expiry dates to reduce food waste.
- **Impact Tracking**: Visualize money saved and CO2 avoided by consuming items before they expire.
- **Price Comparison**: (MVP) Compare prices across major supermarkets (NTUC, Cold Storage, Sheng Siong).
- **Demo Mode**: One-click seeding of sample data for demonstration.

## Tech Stack

- **Frontend**: Next.js (App Router), Tailwind CSS, Recharts.
- **Backend**: NestJS, Prisma ORM, PostgreSQL.
- **Shared**: TypeScript interfaces and Zod schemas.

## Prerequisites

- Node.js (v18+)
- PostgreSQL (running locally or via Docker)

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Database Setup**:
    - Ensure PostgreSQL is running.
    - Create a `.env` file in `apps/api` (copy `.env.example`).
    - Update `DATABASE_URL` in `.env`.
    - Run Prisma migrations:
        ```bash
        npx prisma migrate dev --name init --schema apps/api/prisma/schema.prisma
        ```
        Or push schema directly:
        ```bash
        npx prisma db push --schema apps/api/prisma/schema.prisma
        ```

3.  **Run Development Servers**:
    - **API** (http://localhost:3000):
        ```bash
        npm run dev:api
        ```
    - **Web** (http://localhost:3001):
        ```bash
        npm run dev:web
        ```

## Demo Mode

1.  Register/Login to the app.
2.  On the Dashboard, click the **"Demo Mode"** button.
3.  This will clear your existing data and seed:
    - A monthly budget ($600).
    - Recent transactions from NTUC FairPrice.
    - Pantry items with upcoming expiry dates.
    - Impact statistics.

## Docker

A `docker-compose.yml` is provided for reference, but for local development, running services individually is recommended due to monorepo structure.

To run the database only:
```bash
docker-compose up -d db
```
