const express = require("express");

const router = express.Router();

const auth =
require("../middleware/authMiddleware");

const admin =
require("../middleware/adminMiddleware");

const cinemaController =
require("../controllers/cinemaController");
// Public
router.get(
  "/",
  cinemaController.getCinemas
);

router.get(
  "/:id",
  cinemaController.getCinemaById
);

// Admin
router.post(
  "/",
  auth,
  admin,
  cinemaController.createCinema
);

router.put(
  "/:id",
  auth,
  admin,
  cinemaController.updateCinema
);

router.delete(
  "/:id",
  auth,
  admin,
  cinemaController.deleteCinema
);

module.exports = router;