const mongoose = require("mongoose");
const { logAction } = require("../utils/auditLogger");


const schema = new mongoose.Schema({
  senderAccount: { type: mongoose.Schema.Types.ObjectId, ref: "Account" },
  receiverAccount: { type: mongoose.Schema.Types.ObjectId, ref: "Account" },
  amount: Number,
  type: { type: String, enum: ["INTRA", "INTER"] },
  status: { type: String, enum: ["PENDING", "COMPLETED", "FAILED"] },
  reference: String,
  CreatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  CreatedAt: { type: Date, default: Date.now },
}, { timestamps: true });



await logAction(req.user.id, "TRANSFER_INITIATED", {
  amount,
  receiverAccount,
});

module.exports = mongoose.model("Transaction", schema);