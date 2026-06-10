const express = require("express");

const router = express.Router();

const auth =
require("../middleware/authMiddleware");

const admin =
require("../middleware/adminMiddleware");

const movieController =
require("../controllers/movieController");
// Public
router.get(
  "/",
  movieController.getMovies
);

router.get(
  "/:id",
  movieController.getMovieById
);

// Admin
router.post(
  "/",
  auth,
  admin,
  movieController.createMovie
);

router.put(
  "/:id",
  auth,
  admin,
  movieController.updateMovie
);

router.delete(
  "/:id",
  auth,
  admin,
  movieController.deleteMovie
);

module.exports = router;