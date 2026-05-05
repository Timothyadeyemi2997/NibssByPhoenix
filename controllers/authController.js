const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Customer = require("../models/Customer");

// REGISTER
exports.register = async (req, res) => {
  const { password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await Customer.create({
    ...req.body,
    password: hashedPassword,
  });

  res.json(user);
};

// LOGIN
exports.login = async (req, res) => {
  const user = await Customer.findOne({ email: req.body.email });

  if (!user)
    return res.status(404).json({ message: "User not found" });

  const isMatch = await bcrypt.compare(req.body.password, user.password);

  if (!isMatch)
    return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.json({ token });
};