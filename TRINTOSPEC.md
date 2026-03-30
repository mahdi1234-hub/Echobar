# TrintoSpec Dashboard Integration

A new repository **[trintospec](https://github.com/mahdi1234-hub/trintospec)** has been created with a fully real-time, interactive AI-powered dashboard for tracking solar panel prices, news, reviews, and market announcements in the Tunisian market.

## Repository

- **URL**: https://github.com/mahdi1234-hub/trintospec
- **Stack**: Next.js 15, TypeScript, Tailwind CSS 4, Recharts, Perspective.js
- **AI**: Tavily AI (data scraping), Cerebras AI (chat agent)

## Features

- Real-time solar panel price tracking with 30-second auto-refresh
- Interactive charts: line, area, bar, pie charts, and sparklines (Recharts)
- Comprehensive data grid with inline sparklines
- Perspective.js interactive data explorer (pivot tables, chart switching)
- Cerebras-powered AI chat agent with dashboard context awareness
- Real-time news feed, reviews, and announcements
- Dark theme dashboard UI

## Setup

```bash
git clone https://github.com/mahdi1234-hub/trintospec.git
cd trintospec
npm install
cp .env.example .env.local
# Add your API keys to .env.local
npm run dev
```
