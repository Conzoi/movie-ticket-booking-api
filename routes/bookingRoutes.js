const express =
require("express");

const router =
express.Router();

const auth =
require("../middleware/authMiddleware");

const bookingController =
require("../controllers/bookingController");
router.post(
  "/",
  auth,
  bookingController
  .createBooking
);

router.get(
  "/",
  auth,
  bookingController
  .getBookings
);

router.get(
  "/:id",
  auth,
  bookingController
  .getBookingById
);

router.put(
  "/:id/cancel",
  auth,
  bookingController
  .cancelBooking
);

module.exports = router;