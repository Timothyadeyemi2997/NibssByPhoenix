const mongoose = require("mongoose");

exports.schema = new mongoose.Schema({
  user: String,
  action: String,
  endpoint: String,
  method: String,
  payload: Object,
  details: Object,
  ip: String,
}, { timestamps: true });

module.exports = mongoose.model("AuditLog", schema);