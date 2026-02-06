const YahooFinance = require("yahoo-finance2").default;

const yahooFinance = new YahooFinance({
  suppressNotices: ["yahooSurvey"]
});

async function getCMP(symbol) {
  try {
    const quote = await yahooFinance.quote(symbol);
    return quote?.regularMarketPrice ?? 0;
  } catch {
    return 0;
  }
}

async function getStockFundamentals(symbol) {
  try {
    
    const quote = await yahooFinance.quote(symbol);

    const peRatio = quote?.trailingPE ?? null;

  
    const latestEarnings = null;

    return { peRatio, latestEarnings };
  } catch {
    return { peRatio: null, latestEarnings: null };
  }
}


module.exports = {
  getCMP,
  getStockFundamentals
};
