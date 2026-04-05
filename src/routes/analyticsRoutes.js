const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const authorizeRoles = require("../middleware/authorize");

const { getDashboard } = require("../controllers/analyticsController");

// Viewer + Analyst + Admin
router.get(
  "/dashboard",
  auth,
  authorizeRoles("viewer", "analyst", "admin"),
  getDashboard
);

module.exports = router;