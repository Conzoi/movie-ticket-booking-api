const db = require("../config/db");
exports.createShowtime = (req, res) => {

  const {
    movie_id,
    cinema_id,
    start_time,
    price
  } = req.body;

  const sql = `
    INSERT INTO showtimes
    (
      movie_id,
      cinema_id,
      start_time,
      price
    )
    VALUES (?,?,?,?)
  `;

  db.query(
    sql,
    [
      movie_id,
      cinema_id,
      start_time,
      price
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      const showtimeId =
        result.insertId;

      const seats = [];

      ["A","B","C"].forEach(row => {

        for(let i=1;i<=5;i++){

          seats.push([
            showtimeId,
            `${row}${i}`
          ]);

        }

      });

      db.query(
        `
        INSERT INTO seats
        (
          showtime_id,
          seat_number
        )
        VALUES ?
        `,
        [seats]
      );

      res.status(201).json({
        message:
          "Showtime created"
      });

    }
  );

};
exports.getShowtimes = (
  req,
  res
) => {

  const sql = `
    SELECT

      s.*,

      m.title
      AS movie_title,

      c.name
      AS cinema_name

    FROM showtimes s

    JOIN movies m
      ON s.movie_id = m.id

    JOIN cinemas c
      ON s.cinema_id = c.id

    ORDER BY s.start_time
  `;

  db.query(
    sql,
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);

    }
  );

};
exports.getShowtimeById = (
  req,
  res
) => {

  const { id } =
    req.params;

  const sql = `
    SELECT

      s.*,

      m.title
      AS movie_title,

      c.name
      AS cinema_name

    FROM showtimes s

    JOIN movies m
      ON s.movie_id = m.id

    JOIN cinemas c
      ON s.cinema_id = c.id

    WHERE s.id=?
  `;

  db.query(
    sql,
    [id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      if(result.length===0){

        return res.status(404)
        .json({
          message:
          "Showtime not found"
        });

      }

      res.json(result[0]);

    }
  );

};
exports.updateShowtime = (
  req,
  res
) => {

  const { id } =
    req.params;

  const {
    movie_id,
    cinema_id,
    start_time,
    price
  } = req.body;

  const sql = `
    UPDATE showtimes
    SET
      movie_id=?,
      cinema_id=?,
      start_time=?,
      price=?
    WHERE id=?
  `;

  db.query(
    sql,
    [
      movie_id,
      cinema_id,
      start_time,
      price,
      id
    ],
    (err,result)=>{

      if(err){

        return res
        .status(500)
        .json(err);

      }

      res.json({
        message:
        "Showtime updated"
      });

    }
  );

};
exports.deleteShowtime = (
  req,
  res
) => {

  const { id } =
    req.params;

  db.query(
    `
    DELETE FROM showtimes
    WHERE id=?
    `,
    [id],
    (err,result)=>{

      if(err){

        return res
        .status(500)
        .json(err);

      }

      res.json({
        message:
        "Showtime deleted"
      });

    }
  );

};
exports.getSeatsByShowtime =
(req,res)=>{

  const { id } =
  req.params;

  db.query(
    `
    SELECT *
    FROM seats
    WHERE showtime_id=?
    ORDER BY seat_number
    `,
    [id],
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