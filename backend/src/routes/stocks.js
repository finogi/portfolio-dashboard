const express = require("express");
const fs = require("fs");
const path = require("path");
const { calculateStockMetrics } = require("../utils/calculations");
const { isCacheValid, getCache, setCache } = require("../utils/cache");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    
    if (isCacheValid()) {
      return res.json(getCache());
    }

    
    const filePath = path.join(__dirname, "../../data/portfolio.json");
    const fileData = fs.readFileSync(filePath, "utf-8");
    const portfolio = JSON.parse(fileData);

    
    const calculatedPortfolio = [];
    for (const stock of portfolio) {
      const calculated = await calculateStockMetrics(stock);
      calculatedPortfolio.push(calculated);
    }

  
    setCache(calculatedPortfolio);

    res.json(calculatedPortfolio);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to load portfolio data"
    });
  }
});

module.exports = router;
