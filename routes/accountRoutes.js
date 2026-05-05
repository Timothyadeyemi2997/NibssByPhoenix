const router = require("express").Router();
const { createAccount, getBalance } = require("../controllers/accountController");
const { auth } = require("../middleware/authMiddleware");

router.post("/create", auth, createAccount);
router.get("/balance", auth, getBalance);

module.exports = router;