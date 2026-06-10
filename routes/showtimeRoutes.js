const express =
require("express");

const router =
express.Router();

const auth =
require("../middleware/authMiddleware");

const admin =
require("../middleware/adminMiddleware");

const showtimeController =
require("../controllers/showtimeController");
router.get(
  "/",
  showtimeController
  .getShowtimes
);

router.get(
  "/:id",
  showtimeController
  .getShowtimeById
);

router.get(
  "/:id/seats",
  showtimeController
  .getSeatsByShowtime
);

router.post(
  "/",
  auth,
  admin,
  showtimeController
  .createShowtime
);

router.put(
  "/:id",
  auth,
  admin,
  showtimeController
  .updateShowtime
);

router.delete(
  "/:id",
  auth,
  admin,
  showtimeController
  .deleteShowtime
);

module.exports = router;