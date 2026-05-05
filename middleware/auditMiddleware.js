const { log } = require("../services/auditService");

module.exports = async (req, res, next) => {
  res.on("finish", async () => {
    await log({
      user: req.user?.id,
      action: req.path,
      endpoint: req.originalUrl,
      method: req.method,
      payload: req.body,
      ip: req.ip
    });
  });

  next();
};