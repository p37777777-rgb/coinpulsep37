# CoinSite

CoinSite is a cryptocurrency market dashboard built with Next.js. It brings together live market data, trending assets, category summaries, coin search, price charts, conversion tools, and detailed coin views in a focused terminal-style interface.

## Features

- Bitcoin market overview with interactive candlestick charts
- Trending coins and popular market categories
- Paginated cryptocurrency market list sorted by market capitalization
- Search by coin name or symbol, with keyboard support via `Ctrl + K`
- Individual coin pages with live pricing, market statistics, pool data, links, and a currency converter
- Chart time ranges from one day to the full available history
- CoinGecko-powered data fetching with caching and request timeouts

## Tech Stack

- Next.js 16 with React 19 and TypeScript
- Tailwind CSS 4
- CoinGecko API and GeckoTerminal pool data
- Lightweight Charts for candlestick charts
- Lucide React for interface icons

## Getting Started

### Prerequisites

- Node.js 20 or newer
- A CoinGecko API key

### Environment Variables

Create a `.env.local` file in the project root:

```env
COINGECKO_BASE_URL=https://api.coingecko.com/api/v3
COINGECKO_API_KEY=your_coingecko_api_key
```

`COINGECKO_BASE_URL` should point to the CoinGecko API endpoint available for your plan. The application checks for both variables when it starts.

### Install and Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Available Scripts

```bash
npm run dev    # Start the development server
npm run build  # Create a production build
npm run start  # Run the production server
npm run lint   # Run ESLint
```

## Project Structure

```text
app/                 Application routes and API endpoints
components/          Dashboard, chart, search, table, and shared UI components
lib/                 CoinGecko data access and utility functions
public/              Static assets
constants.ts         Chart and interface configuration
```

## Data Source

Market data is provided by CoinGecko. Data availability, rate limits, and endpoint access depend on the API plan and network connectivity.

## Disclaimer

CoinSite is an informational dashboard only. It does not provide investment, trading, or financial advice.
