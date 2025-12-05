// Frontend-only stock price service (no backend needed)
const SUPPORTED_STOCKS = ['GOOG', 'TSLA', 'AMZN', 'META', 'NVDA'];

const basePrices = {
  'GOOG': 140,
  'TSLA': 250,
  'AMZN': 150,
  'META': 350,
  'NVDA': 500
};

// Generate random stock price
export function generateStockPrice(ticker) {
  const basePrice = basePrices[ticker] || 100;
  const variation = (Math.random() - 0.5) * 10; // ±5 variation
  return (basePrice + variation).toFixed(2);
}

// Initialize stock prices
export function initializeStockPrices() {
  const prices = {};
  SUPPORTED_STOCKS.forEach(ticker => {
    prices[ticker] = generateStockPrice(ticker);
  });
  return prices;
}

// Update stock prices (simulates real-time updates)
export function updateStockPrices(currentPrices) {
  const updated = { ...currentPrices };
  SUPPORTED_STOCKS.forEach(ticker => {
    updated[ticker] = generateStockPrice(ticker);
  });
  return updated;
}

export { SUPPORTED_STOCKS };

