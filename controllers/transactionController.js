const transactionQueue = require("../queue/transactionQueue");
const Idempotency = require("../models/IdempotencyKey");
const { logAction } = require("../utils/auditLogger");

exports.nameEnquiry = async (req, res) => {
  try {
  const { accountNumber, bankCode } = req.body;

  const response = await nibssService.nameEnquiry(accountNumber, bankCode);

  res.json(response.data);
} catch (err) {
  res.status(500).json(err.message);
}
};

exports.intraTransfer = async (req, res) => {
  const { receiverAccount, amount } = req.body;

  const sender = await Account.findOne({ customer: req.user.id });
  const receiver = await Account.findOne({ accountNumber: receiverAccount });

  if (!receiver) return res.status(404).json({ msg: "Receiver not found" });

  if (sender.balance < amount) {
    return res.status(400).json({ msg: "Insufficient funds" });
  }

  sender.balance -= amount;
  receiver.balance += amount;

  await sender.save();
  await receiver.save();

  const tx = await Transaction.create({
    senderAccount: sender._id,
    receiverAccount,
    amount,
    type: "INTRA",
    status: "SUCCESS"
  });

  res.json(tx);
};

exports.interTransfer = async (req, res) => {
  const payload = req.body;

  const response = await nibssService.interBankTransfer(payload);

  res.json(response.data);
};

exports.getBalance = async (req, res) => {
  const account = await Account.findOne({ customer: req.user.id });

  res.json({ balance: account.balance });
};

exports.getTransactionStatus = async (req, res) => {
  const tx = await Transaction.findById(req.params.id);

  res.json(tx);
};

exports.getMyTransactions = async (req, res) => {
  const account = await Account.findOne({ customer: req.user.id });

  const txs = await Transaction.find({
    senderAccount: account._id
  });

  res.json(txs);
};