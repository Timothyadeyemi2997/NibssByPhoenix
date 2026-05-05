const Account = require("../models/Account");
const Customer = require("../models/Customer");
const { generateAccountNumber } = require("../utils/generateAccount");

exports.createAccount = async (req, res) => {
  try {
    
  const customer = await Customer.findById(req.user.id);

  if (!customer.isVerified) {
    return res.status(400).json({ msg: "Customer not verified" });
  }

  const existingAccount = await Account.findOne({ customer: customer._id });

  if (existingAccount) {
    return res.status(400).json({ msg: "Account already exists" });
  }

  const account = await Account.create({
    customer: customer._id,
    accountNumber: Math.floor(1000000000 + Math.random() * 9000000000),
    balance: 15000
  });

  res.json(account);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.getBalance = async (req, res) => {
  try {
    const acc = await Account.findOne({ customer: req.user.id });
    if (!acc) {
      return res.status(404).json({ msg: "Account not found" });
    }
    res.json({ balance: acc.balance });
  } catch (err) {
    res.status(500).json(err.message);
  }
};