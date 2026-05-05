app.post("/mock-nibss/verify", (req, res) => {
  const { bvn, nin } = req.body;

  if (bvn || nin) {
    return res.json({ success: true });
  }

  res.json({ success: false });
});



const express = require("express");
const rateLimiter = require("./middleware/rateLimiter");

const app = express();
app.use(express.json());
app.use(rateLimiter);

// Routes
app.use("/auth", require("./routes/authRoutes"));
app.use("/customer", require("./routes/customerRoutes"));
app.use("/account", require("./routes/accountRoutes"));
app.use("/transaction", require("./routes/transactionRoutes"));

// MOCK NIBSS
app.post("/mock-nibss/verify", (req, res) => {
  const { bvn, nin } = req.body;
  res.json({ success: !!(bvn || nin) });
});

module.exports = app;