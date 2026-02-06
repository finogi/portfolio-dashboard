const {
  getCMP,
  getStockFundamentals
} = require("../services/financeServices");

function round(value) {
  return Number(value.toFixed(2));
}

async function calculateStockMetrics(stock) {
  const cmp = await getCMP(stock.symbol);

  let peRatio = null;
  let latestEarnings = null;


  if (stock.symbol.endsWith(".NS")) {
    const fundamentals = await getStockFundamentals(stock.symbol);
    peRatio = fundamentals.peRatio;
    latestEarnings = fundamentals.latestEarnings;
  }

  const investment = round(stock.purchasePrice * stock.quantity);
  const presentValue = round(cmp * stock.quantity);
  const gainLoss = round(presentValue - investment);

  return {
    ...stock,
    cmp: round(cmp),
    investment,
    presentValue,
    gainLoss,
    peRatio: peRatio !== null ? round(peRatio) : "-",
    latestEarnings:
      latestEarnings !== null ? round(latestEarnings) : "-"
  };
}

module.exports = { calculateStockMetrics };
