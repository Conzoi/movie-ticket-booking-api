const db = require("../config/db");
exports.createBooking = (req, res) => {

  const userId = req.user.id;

  const {
    showtime_id,
    seat_id
  } = req.body;

  db.beginTransaction(err => {

    if (err) {
      return res.status(500).json(err);
    }

    db.query(
      `
      SELECT *
      FROM seats
      WHERE id=?
      FOR UPDATE
      `,
      [seat_id],
      (err, seatResult) => {

        if (err) {

          return db.rollback(() => {
            res.status(500).json(err);
          });

        }

        if (
          seatResult.length === 0
        ) {

          return db.rollback(() => {
            res.status(404).json({
              message:
                "Seat not found"
            });
          });

        }

        const seat =
          seatResult[0];

        if (
          seat.status === "booked"
        ) {

          return db.rollback(() => {
            res.status(400).json({
              message:
                "Seat already booked"
            });
          });

        }

        db.query(
          `
          SELECT *
          FROM showtimes
          WHERE id=?
          `,
          [showtime_id],
          (err, showtimeResult) => {

            if (err) {

              return db.rollback(() => {
                res.status(500).json(err);
              });

            }

            const price =
              showtimeResult[0]
                .price;

            db.query(
              `
              INSERT INTO bookings
              (
                user_id,
                showtime_id,
                seat_id,
                total_price
              )
              VALUES (?,?,?,?)
              `,
              [
                userId,
                showtime_id,
                seat_id,
                price
              ],
              (err, result) => {

                if (err) {

                  return db.rollback(
                    () => {
                      res
                      .status(500)
                      .json(err);
                    }
                  );

                }

                db.query(
                  `
                  UPDATE seats
                  SET status='booked'
                  WHERE id=?
                  `,
                  [seat_id],
                  (err) => {

                    if (err) {

                      return db.rollback(
                        () => {
                          res
                          .status(500)
                          .json(err);
                        }
                      );

                    }

                    db.commit(
                      err => {

                        if (err) {

                          return db.rollback(
                            () => {
                              res
                              .status(500)
                              .json(err);
                            }
                          );

                        }

                        res
                        .status(201)
                        .json({

                          message:
                          "Booking Success",

                          bookingId:
                          result.insertId

                        });

                      }
                    );

                  }
                );

              }
            );

          }
        );

      }
    );

  });

};
exports.getBookings =
(req,res)=>{

  db.query(
    `
    SELECT
      b.*,
      s.seat_number
    FROM bookings b
    JOIN seats s
      ON b.seat_id=s.id
    WHERE user_id=?
    ORDER BY b.created_at DESC
    `,
    [req.user.id],
    (err,result)=>{

      if(err){

        return res
        .status(500)
        .json(err);

      }

      res.json(result);

    }
  );

};
exports.getBookingById =
(req,res)=>{

  const { id } =
  req.params;

  const sql = `
    SELECT

      b.*,

      s.seat_number,

      m.title,

      c.name AS cinema_name

    FROM bookings b

    JOIN seats s
      ON b.seat_id=s.id

    JOIN showtimes st
      ON b.showtime_id=st.id

    JOIN movies m
      ON st.movie_id=m.id

    JOIN cinemas c
      ON st.cinema_id=c.id

    WHERE b.id=?
  `;

  db.query(
    sql,
    [id],
    (err,result)=>{

      if(err){

        return res
        .status(500)
        .json(err);

      }

      if(result.length===0){

        return res
        .status(404)
        .json({
          message:
          "Booking not found"
        });

      }

      res.json(result[0]);

    }
  );

};
exports.cancelBooking =
(req,res)=>{

  const { id } =
  req.params;

  db.query(
    `
    SELECT *
    FROM bookings
    WHERE id=?
    `,
    [id],
    (err,result)=>{

      if(result.length===0){

        return res
        .status(404)
        .json({
          message:
          "Booking not found"
        });

      }

      const booking =
      result[0];

      db.query(
        `
        UPDATE bookings
        SET status='cancelled'
        WHERE id=?
        `,
        [id]
      );

      db.query(
        `
        UPDATE seats
        SET status='available'
        WHERE id=?
        `,
        [booking.seat_id]
      );

      res.json({
        message:
        "Booking cancelled"
      });

    }
  );

};