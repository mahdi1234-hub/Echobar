# TrintoSpec Dashboard

Real-time interactive streaming dashboard for the Tunisian solar panel market, built with [Perspective.js](https://perspective.finos.org/) and powered by [Tavily AI](https://tavily.com/) for live data extraction.

## Repository

https://github.com/mahdi1234-hub/trintospec

## Architecture

Follows the exact Perspective.js streaming pattern:

| File | Description |
|------|-------------|
| `index.html` | Perspective viewer with WASM preloads and CDN imports |
| `index.css` | Full-viewport viewer positioning |
| `streaming.js` | Real-time streaming data with Tavily AI integration |
| `server.js` | Express server with Tavily API proxy |

## Data tracked

- Solar panel prices (TND) across 13 brands and 9 regions
- News feed, customer reviews, announcements, releases
- Real-time bid/ask/change with gradient visualizations
- Volume, efficiency, ratings, sentiment, warranty data

## Run

```bash
git clone https://github.com/mahdi1234-hub/trintospec.git
cd trintospec && npm install
TAVILY_API_KEY=your_key npm start
```
