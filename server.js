require("dotenv").config();

const express = require("express");
const cors = require("cors");
const authRoutes =
require("./routes/authRoutes");
const auth =
require("./middleware/authMiddleware");
const movieRoutes =
require("./routes/movieRoutes");
const cinemaRoutes =
require("./routes/cinemaRoutes");
const showtimeRoutes =
require("./routes/showtimeRoutes");
const bookingRoutes =
require("./routes/bookingRoutes");
const paymentRoutes =
require("./routes/paymentRoutes");
const reportRoutes =
require("./routes/reportRoutes");
require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());
app.use(
  "/api/auth",
  authRoutes
);
app.use(
  "/api/reports",
  reportRoutes
);
app.use(
  "/api/payments",
  paymentRoutes
);
app.use(
  "/api/bookings",
  bookingRoutes
);
app.use(
  "/api/showtimes",
  showtimeRoutes
);
app.use(
  "/api/cinemas",
  cinemaRoutes
);
app.use(
  "/api/movies",
  movieRoutes
);
app.get("/", (req, res) => {

  res.json({
    message:
      "Movie Ticket Booking API Running"
  });

});
app.get(
  "/profile",
  auth,
  (req, res) => {

    res.json(req.user);

  }
);
const PORT =
process.env.PORT || 3000;

app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );

});