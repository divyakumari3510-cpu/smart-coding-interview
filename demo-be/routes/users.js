const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");

router.post("/register", userController.register);

router.post("/login", userController.login);

router.post("/forgot", userController.forgotPassword);

// ✅ VERIFY OTP ROUTE ADD KARO
router.post("/verify-otp", userController.verifyOtp);

// reset password
router.post("/reset-password", userController.resetPassword);

module.exports = router;