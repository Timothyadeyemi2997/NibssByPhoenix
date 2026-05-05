const router = require("express").Router();
const { onboard } = require("../controllers/customerController");
const { auth } = require("../middleware/authMiddleware");

router.post("/onboard", auth, onboard);

module.exports = router;