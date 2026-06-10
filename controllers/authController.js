const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
exports.register = async (req, res) => {

  const {
    name,
    email,
    password
  } = req.body;

  try {

    db.query(
      "SELECT * FROM users WHERE email=?",
      [email],
      async (err, result) => {

        if (err) {
          return res.status(500).json(err);
        }

        if (result.length > 0) {

          return res.status(400).json({
            message: "Email already exists"
          });

        }

        const hashedPassword =
          await bcrypt.hash(password, 10);

        db.query(
          `
          INSERT INTO users
          (
            name,
            email,
            password
          )
          VALUES (?,?,?)
          `,
          [
            name,
            email,
            hashedPassword
          ],
          (err) => {

            if (err) {
              return res.status(500).json(err);
            }

            res.status(201).json({
              message:
                "Register Success"
            });

          }
        );

      }
    );

  } catch (error) {

    res.status(500).json(error);

  }

};
exports.login = (req, res) => {

  const {
    email,
    password
  } = req.body;

  db.query(
    `
    SELECT *
    FROM users
    WHERE email=?
    `,
    [email],
    async (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (result.length === 0) {

        return res.status(404).json({
          message: "User Not Found"
        });

      }

      const user = result[0];

      const isMatch =
        await bcrypt.compare(
          password,
          user.password
        );

      if (!isMatch) {

        return res.status(400).json({
          message: "Wrong Password"
        });

      }

      const token = jwt.sign(
        {
          id: user.id,
          role: user.role
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "1d"
        }
      );

      res.json({
        token
      });

    }
  );

};