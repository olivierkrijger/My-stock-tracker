// ============================================================
// YOUR STOCKS & ETFs — Edit this file to add or remove stocks!
// Just add a new line following the same pattern.
// ============================================================

const PORTFOLIO = [
  // --- YOUR CURRENT STOCKS ---
  { symbol: "HEIA",  name: "Heineken NV",               shares: 4,  avgCost: 77.96,   currency: "EUR", type: "stock", emoji: "🍺" },
  { symbol: "INGA",  name: "ING Groep NV",               shares: 39, avgCost: 23.907,  currency: "EUR", type: "stock", emoji: "🏦" },
  { symbol: "TNYA",  name: "Tenaya Therapeutics Inc",     shares: 25, avgCost: 0.5734,  currency: "USD", type: "stock", emoji: "🫀" },
  { symbol: "UNA",   name: "Unilever PLC",                shares: 3,  avgCost: 62.58,   currency: "EUR", type: "stock", emoji: "🧴" },

  // --- YOUR ETFs ---
  { symbol: "QDVU",  name: "iShares Core S&P 500 UCITS ETF",        shares: 8, avgCost: 13.012, currency: "EUR", type: "etf", emoji: "📊" },
  { symbol: "TDIV",  name: "VanEck Developed Markets Dividend ETF",  shares: 3, avgCost: 52.88,  currency: "EUR", type: "etf", emoji: "🌍" },

  // --- ADD NEW STOCKS BELOW (remove the // to activate) ---
  // { symbol: "ASML", name: "ASML Holding NV",   shares: 1, avgCost: 700, currency: "EUR", type: "stock", emoji: "🔬" },
  // { symbol: "AAPL", name: "Apple Inc",          shares: 5, avgCost: 150, currency: "USD", type: "stock", emoji: "🍎" },
  // { symbol: "TSLA", name: "Tesla Inc",          shares: 2, avgCost: 200, currency: "USD", type: "stock", emoji: "⚡" },
  // { symbol: "NVDA", name: "NVIDIA Corporation", shares: 1, avgCost: 500, currency: "USD", type: "stock", emoji: "🖥️" },
];

export default PORTFOLIO;
