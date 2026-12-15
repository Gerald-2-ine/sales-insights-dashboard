# SalesScope — Sales Analytics Dashboard

A responsive sales dashboard built with Next.js 15 (App Router), TypeScript, Tailwind CSS, and Recharts. It compares monthly sales for 2022, 2023, and 2024.

> Dataset note: The included figures are synthetic demonstration data, not downloaded Kaggle records and not actual business results. This keeps the project runnable without a Kaggle API key and avoids misrepresenting sample figures as sourced data.

## Features
- Year selector for 2022, 2023, and 2024.
- KPI cards for revenue, orders, customers, and average monthly sales.
- Monthly revenue visualisation with Bar, Line, and Pie chart modes.
- Month search/filter and a minimum revenue threshold input.
- Responsive monthly sales table with category and performance indicator.
- Export the currently filtered records to CSV.
- Reusable components and a central typed data module.

## Tech stack
- Next.js 15 + React 19
- TypeScript
- Tailwind CSS 3
- Recharts for data visualisation
- Lucide React icons

## Getting started
Requirements: Node.js 20.9 or newer and npm.

Install dependencies and run the development server:
```bash
npm install
npm run dev
```
Open http://localhost:3000.

For a production build:
```bash
npm run build
npm start
```

## Project structure
```text
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    dashboard.tsx
    sales-chart.tsx
    stat-card.tsx
  lib/
    sales-data.ts
```

## Data notes
The dashboard currently runs entirely on local mock data. Replace the arrays in src/lib/sales-data.ts with a properly licensed Kaggle dataset or a trusted API before presenting the figures as real business data. Document the dataset name, author, source URL, licence, and transformations. No live API integration is currently implemented.

## Suggested next improvements
- Add CSV upload and map uploaded columns to the SalesRecord model.
- Add date-range and product/category filters.
- Add API loading, empty, and error states.
- Add unit tests for aggregation, filtering, and currency formatting.
