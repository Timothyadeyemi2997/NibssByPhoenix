const AuditLog = require("../models/AuditLog");

exports.log = async (data) => {
  await AuditLog.create(data);
};

// Get all logs (admin only)
exports.getLogs = async (req, res) => {
  const logs = await AuditLog.find().sort({ timestamp: -1 });
  res.json(logs);
};

// Get logs for the authenticated user
exports.getMyLogs = async (req, res) => {
  const logs = await AuditLog.find({ user: req.user.id }).sort({ timestamp: -1 });
  res.json(logs); 
}

exports.getLogsByAction = async (req, res) => {
  const { action } = req.params;
  const logs = await AuditLog.find({ action }).sort({ timestamp: -1 });
  res.json(logs);
};

// Get logs by date range
exports.getLogsByDateRange = async (req, res) => {
  const { start, end } = req.query;
  const logs = await AuditLog.find({
    timestamp: { $gte: new Date(start), $lte: new Date(end) }
  }).sort({ timestamp: -1 });
  res.json(logs);
};

// Get logs by user
exports.getLogsByUser = async (req, res) => {
  const { userId } = req.params;
  const logs = await AuditLog.find({ user: userId }).sort({ timestamp: -1 });
  res.json(logs);
};

// Get logs by action and user
exports.getLogsByActionAndUser = async (req, res) => {
  const { action, userId } = req.params;
  const logs = await AuditLog.find({ action, user: userId }).sort({ timestamp: -1 });
  res.json(logs);
};

// Get logs by action and date range
exports.getLogsByActionAndDateRange = async (req, res) => {
  const { action } = req.params;  
  const { start, end } = req.query;
  const logs = await AuditLog.find({  
    action,
    timestamp: { $gte: new Date(start), $lte: new Date(end) }
  }).sort({ timestamp: -1 });
  res.json(logs);
};

// Get logs by user and date range
exports.getLogsByUserAndDateRange = async (req, res) => {
  const { userId } = req.params;  
  const { start, end } = req.query;
  const logs = await AuditLog.find({  
    user: userId,
    timestamp: { $gte: new Date(start), $lte: new Date(end) }
  }).sort({ timestamp: -1 });
  res.json(logs);
};