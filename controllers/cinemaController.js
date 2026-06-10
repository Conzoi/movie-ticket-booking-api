const db = require("../config/db");
exports.createCinema = (req, res) => {

  const {
    name,
    address,
    city
  } = req.body;

  const sql = `
    INSERT INTO cinemas
    (
      name,
      address,
      city
    )
    VALUES (?,?,?)
  `;

  db.query(
    sql,
    [
      name,
      address,
      city
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.status(201).json({
        message: "Cinema created"
      });

    }
  );

};
exports.getCinemas = (req, res) => {

  db.query(
    `
    SELECT *
    FROM cinemas
    ORDER BY created_at DESC
    `,
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);

    }
  );

};
exports.getCinemaById = (req, res) => {

  const { id } = req.params;

  db.query(
    `
    SELECT *
    FROM cinemas
    WHERE id=?
    `,
    [id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (result.length === 0) {

        return res.status(404).json({
          message: "Cinema not found"
        });

      }

      res.json(result[0]);

    }
  );

};
exports.updateCinema = (req, res) => {

  const { id } = req.params;

  const {
    name,
    address,
    city
  } = req.body;

  const sql = `
    UPDATE cinemas
    SET
      name=?,
      address=?,
      city=?
    WHERE id=?
  `;

  db.query(
    sql,
    [
      name,
      address,
      city,
      id
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (result.affectedRows === 0) {

        return res.status(404).json({
          message: "Cinema not found"
        });

      }

      res.json({
        message: "Cinema updated"
      });

    }
  );

};
exports.deleteCinema = (req, res) => {

  const { id } = req.params;

  db.query(
    `
    DELETE FROM cinemas
    WHERE id=?
    `,
    [id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (result.affectedRows === 0) {

        return res.status(404).json({
          message: "Cinema not found"
        });

      }

      res.json({
        message: "Cinema deleted"
      });

    }
  );

};