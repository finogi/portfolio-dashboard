const express = require("express");
const cors = require("cors");
const stockRoutes = require("./routes/stocks");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

app.get("/", (req, res) => {
  res.send("Portfolio Backend is running");
});

app.use("/api/stocks", stockRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});




