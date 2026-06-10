const db = require("../config/db");
exports.getRevenue =
(req,res)=>{

  db.query(
    `
    SELECT

      SUM(amount)
      AS totalRevenue

    FROM payments

    WHERE payment_status='paid'
    `,
    (err,result)=>{

      if(err){

        return res
        .status(500)
        .json(err);

      }

      res.json(
        result[0]
      );

    }
  );

};
exports.getRevenueByDay =
(req,res)=>{

  const sql = `
    SELECT

      DATE(created_at)
      AS date,

      SUM(amount)
      AS revenue

    FROM payments

    WHERE payment_status='paid'

    GROUP BY
      DATE(created_at)

    ORDER BY
      DATE(created_at)
  `;

  db.query(
    sql,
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
exports.getTopMovies =
(req,res)=>{

  const sql = `
    SELECT

      m.title,

      COUNT(*)
      AS totalBookings

    FROM bookings b

    JOIN showtimes st
      ON b.showtime_id=st.id

    JOIN movies m
      ON st.movie_id=m.id

    WHERE b.status='confirmed'

    GROUP BY m.id

    ORDER BY
      totalBookings DESC

    LIMIT 10
  `;

  db.query(
    sql,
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
exports.getTopCinemas =
(req,res)=>{

  const sql = `
    SELECT

      c.name,

      COUNT(*)
      AS totalBookings

    FROM bookings b

    JOIN showtimes st
      ON b.showtime_id=st.id

    JOIN cinemas c
      ON st.cinema_id=c.id

    GROUP BY c.id

    ORDER BY
      totalBookings DESC

    LIMIT 10
  `;

  db.query(
    sql,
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
exports.getTicketStats =
(req,res)=>{

  db.query(
    `
    SELECT

      COUNT(*)
      AS totalTickets

    FROM bookings

    WHERE status='confirmed'
    `,
    (err,result)=>{

      if(err){

        return res
        .status(500)
        .json(err);

      }

      res.json(
        result[0]
      );

    }
  );

};
exports.getSeatOccupancy =
(req,res)=>{

  const sql = `
    SELECT

      (
        COUNT(
          CASE
          WHEN status='booked'
          THEN 1
          END
        )

        /

        COUNT(*)

      ) * 100

      AS occupancyRate

    FROM seats
  `;

  db.query(
    sql,
    (err,result)=>{

      if(err){

        return res
        .status(500)
        .json(err);

      }

      res.json(
        result[0]
      );

    }
  );

};
exports.getDashboard =
(req,res)=>{

  const sql = `
    SELECT

      (SELECT COUNT(*) FROM users)
      AS totalUsers,

      (SELECT COUNT(*) FROM movies)
      AS totalMovies,

      (SELECT COUNT(*) FROM bookings)
      AS totalBookings,

      (
        SELECT
        SUM(amount)
        FROM payments
        WHERE payment_status='paid'
      )
      AS revenue
  `;

  db.query(
    sql,
    (err,result)=>{

      if(err){

        return res
        .status(500)
        .json(err);

      }

      res.json(
        result[0]
      );

    }
  );

};