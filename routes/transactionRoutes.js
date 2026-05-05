const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/transactionController");
const auth = require("../middleware/authMiddleware");

router.post("/name-enquiry", auth, ctrl.nameEnquiry);
router.post("/transfer/intra", auth, ctrl.intraTransfer);
router.post("/transfer/inter", auth, ctrl.interTransfer);
router.get("/balance", auth, ctrl.getBalance);
router.get("/status/:id", auth, ctrl.getTransactionStatus);
router.get("/transactions", auth, ctrl.getMyTransactions);

module.exports = router;