const express =
require("express");

const router =
express.Router();

const auth =
require("../middleware/authMiddleware");

const admin =
require("../middleware/adminMiddleware");

const paymentController =
require("../controllers/paymentController");

router.post(
  "/cod",
  auth,
  paymentController.payCOD
);

router.post(
  "/vnpay",
  auth,
  paymentController
  .createVNPayPayment
);

router.get(
  "/vnpay-return",
  paymentController
  .vnpayReturn
);

router.get(
  "/",
  auth,
  admin,
  paymentController
  .getPayments
);

module.exports = router;