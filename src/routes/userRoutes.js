const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const authorizeRoles = require("../middleware/authorize");

const {
  getAllUsers,
  updateUser,
  deleteUser
} = require("../controllers/userController");

// All routes are ADMIN only
router.get("/", auth, authorizeRoles("admin"), getAllUsers);

router.patch("/:id", auth, authorizeRoles("admin"), updateUser);

router.delete("/:id", auth, authorizeRoles("admin"), deleteUser);

module.exports = router;