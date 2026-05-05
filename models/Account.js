const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
  accountNumber: String,
  balance: { type: Number, default: #15000 },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Account", schema);