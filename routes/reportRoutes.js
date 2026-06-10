const express =
require("express");

const router =
express.Router();

const auth =
require("../middleware/authMiddleware");

const admin =
require("../middleware/adminMiddleware");

const reportController =
require("../controllers/reportController");
router.get(
  "/dashboard",
  auth,
  admin,
  reportController
  .getDashboard
);

router.get(
  "/revenue",
  auth,
  admin,
  reportController
  .getRevenue
);

router.get(
  "/revenue/day",
  auth,
  admin,
  reportController
  .getRevenueByDay
);

router.get(
  "/top-movies",
  auth,
  admin,
  reportController
  .getTopMovies
);

router.get(
  "/top-cinemas",
  auth,
  admin,
  reportController
  .getTopCinemas
);

router.get(
  "/tickets",
  auth,
  admin,
  reportController
  .getTicketStats
);

router.get(
  "/occupancy",
  auth,
  admin,
  reportController
  .getSeatOccupancy
);

module.exports = router;