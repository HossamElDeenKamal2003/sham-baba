const express = require("express");
const authRoutes = require("./authRouter");
// لو هتضيف مستقبلاً wallet أو transfer routes:
// const walletRoutes = require("./walletRoutes");
// const transferRoutes = require("./transferRoutes");

const router = express.Router();
/**
 * @swagger
 * tags:
 *   - name: Merchant
 *     description: عمليات التاجر مثل signup و login
 *   - name: Customer
 *     description: عمليات العميل مثل signup, login, verifyOtp
 */

// Base routes
router.use("/auth", authRoutes);
// router.use("/wallet", walletRoutes);
// router.use("/transfer", transferRoutes);

module.exports = router;
