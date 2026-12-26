const express = require("express");
const StatsController = require("./Stats.controller");
// these two requires follow your middlewares folder, change the export style if yours is different
const auth = require("../../middlewares/authMiddleware");
const restrictTo = require("../../middlewares/restrictTo");

const router = express.Router();

router.get("/", auth, restrictTo("admin"), StatsController.getStats);

module.exports = router;
