const Idempotency = require("../models/IdempotencyKey");

exports.checkIdempotency = async (req, res, next) => {
  const key = req.headers["idempotency-key"];

  if (!key) return res.status(400).json("Idempotency key required");

  const existing = await IdempotencyKey.findOne({
    key,
    user: req.user.id
  });

  if (existing) {
    return res.json(existing.response);
  }

  res.originalJson = res.json;

  res.json = async (body) => {
    await IdempotencyKey.create({
      key,
      user: req.user.id,
      response: body
    });

    return res.originalJson(body);
  };

  next();
};

module.exports = { checkIdempotency };