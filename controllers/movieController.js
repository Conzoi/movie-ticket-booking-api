const db = require("../config/db");
exports.createMovie = (req, res) => {

  const {
    title,
    description,
    duration,
    genre,
    image,
    release_date
  } = req.body;

  const sql = `
    INSERT INTO movies
    (
      title,
      description,
      duration,
      genre,
      image,
      release_date
    )
    VALUES (?,?,?,?,?,?)
  `;

  db.query(
    sql,
    [
      title,
      description,
      duration,
      genre,
      image,
      release_date
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.status(201).json({
        message: "Movie created"
      });

    }
  );

};
exports.getMovies = (req, res) => {

  db.query(
    "SELECT * FROM movies ORDER BY created_at DESC",
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);

    }
  );

};
exports.getMovieById = (req, res) => {

  const { id } = req.params;

  db.query(
    "SELECT * FROM movies WHERE id=?",
    [id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (result.length === 0) {

        return res.status(404).json({
          message: "Movie not found"
        });

      }

      res.json(result[0]);

    }
  );

};
exports.updateMovie = (req, res) => {

  const { id } = req.params;

  const {
    title,
    description,
    duration,
    genre,
    image,
    release_date
  } = req.body;

  const sql = `
    UPDATE movies
    SET
      title=?,
      description=?,
      duration=?,
      genre=?,
      image=?,
      release_date=?
    WHERE id=?
  `;

  db.query(
    sql,
    [
      title,
      description,
      duration,
      genre,
      image,
      release_date,
      id
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (result.affectedRows === 0) {

        return res.status(404).json({
          message: "Movie not found"
        });

      }

      res.json({
        message: "Movie updated"
      });

    }
  );

};
exports.deleteMovie = (req, res) => {

  const { id } = req.params;

  db.query(
    "DELETE FROM movies WHERE id=?",
    [id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (result.affectedRows === 0) {

        return res.status(404).json({
          message: "Movie not found"
        });

      }

      res.json({
        message: "Movie deleted"
      });

    }
  );

};