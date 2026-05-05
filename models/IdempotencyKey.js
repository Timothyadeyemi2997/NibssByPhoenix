const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  key: String,
  response: Object,
  createdAt: { type: Date, default: Date.now, expires: 86400 },
});

module.exports = mongoose.model("IdempotencyKey", schema);