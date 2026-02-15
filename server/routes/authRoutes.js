const express = require("express");
const { body } = require("express-validator");
const { register, login, me } = require("../controllers/authController");
const { protect } = require("../middleware/auth");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

router.post(
  "/register",
  [
    body("name").trim().isLength({ min: 2 }).withMessage("name must be at least 2 characters"),
    body("email").isEmail().withMessage("valid email required"),
    body("password")
      .isLength({ min: 8 })
      .withMessage("password must be at least 8 characters")
      .matches(/[A-Z]/)
      .withMessage("password must contain at least one uppercase letter")
      .matches(/[a-z]/)
      .withMessage("password must contain at least one lowercase letter")
      .matches(/[0-9]/)
      .withMessage("password must contain at least one number")
  ],
  validateRequest,
  register
);

router.post(
  "/login",
  [
    body("email").isEmail().withMessage("valid email required"),
    body("password").isLength({ min: 8 }).withMessage("password is required")
  ],
  validateRequest,
  login
);

router.get("/me", protect, me);

module.exports = router;