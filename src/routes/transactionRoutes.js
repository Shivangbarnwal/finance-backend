const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const authorizeRoles = require("../middleware/authorize");

const {
  createTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction
} = require("../controllers/transactionController");

// Admin → create
router.post("/", auth, authorizeRoles("admin"), createTransaction);

// Admin + Analyst → view
router.get("/", auth, authorizeRoles("admin", "analyst"), getTransactions);

// Update (Admin only)
router.patch("/:id", auth, authorizeRoles("admin"), updateTransaction);

// Delete (Admin only)
router.delete("/:id", auth, authorizeRoles("admin"), deleteTransaction);
module.exports = router;