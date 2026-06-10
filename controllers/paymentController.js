const db = require("../config/db");
const moment = require("moment");
const qs = require("qs");
const crypto = require("crypto");
exports.payCOD = (req, res) => {

  const { bookingId } = req.body;

  db.query(
    `
    SELECT *
    FROM bookings
    WHERE id=?
    `,
    [bookingId],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (result.length === 0) {

        return res.status(404).json({
          message: "Booking not found"
        });

      }

      const booking =
      result[0];

      db.query(
        `
        INSERT INTO payments
        (
          booking_id,
          amount,
          payment_method
        )
        VALUES (?,?,?)
        `,
        [
          bookingId,
          booking.total_price,
          "COD"
        ],
        (err) => {

          if (err) {
            return res.status(500).json(err);
          }

          db.query(
            `
            UPDATE bookings
            SET status='confirmed'
            WHERE id=?
            `,
            [bookingId]
          );

          res.json({
            message:
            "COD selected"
          });

        }
      );

    }
  );

};
exports.createVNPayPayment =
(req, res) => {

  const { bookingId } =
  req.body;

  db.query(
    `
    SELECT *
    FROM bookings
    WHERE id=?
    `,
    [bookingId],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      if(result.length===0){

        return res.status(404)
        .json({
          message:
          "Booking not found"
        });

      }

      const booking =
      result[0];

      const amount =
      booking.total_price;

      const txnRef =
      bookingId;

      const createDate =
      moment().format(
        "YYYYMMDDHHmmss"
      );

      let vnp_Params = {

        vnp_Version:
        "2.1.0",

        vnp_Command:
        "pay",

        vnp_TmnCode:
        process.env
        .VNP_TMN_CODE,

        vnp_Amount:
        amount * 100,

        vnp_CurrCode:
        "VND",

        vnp_TxnRef:
        txnRef,

        vnp_OrderInfo:
        `Booking ${bookingId}`,

        vnp_OrderType:
        "other",

        vnp_ReturnUrl:
        process.env
        .VNP_RETURN_URL,

        vnp_CreateDate:
        createDate
      };

      const signData =
      qs.stringify(
        vnp_Params,
        { encode:false }
      );

      const secureHash =
      crypto
      .createHmac(
        "sha512",
        process.env
        .VNP_HASH_SECRET
      )
      .update(
        Buffer.from(
          signData,
          "utf-8"
        )
      )
      .digest("hex");

      vnp_Params[
        "vnp_SecureHash"
      ] = secureHash;

      const paymentUrl =
      process.env.VNP_URL +
      "?" +
      qs.stringify(
        vnp_Params,
        { encode:false }
      );

      res.json({
        paymentUrl
      });

    }
  );

};
exports.vnpayReturn =
(req, res) => {

  const {
    vnp_ResponseCode,
    vnp_TxnRef
  } = req.query;

  if (
    vnp_ResponseCode === "00"
  ) {

    db.query(
      `
      INSERT INTO payments
      (
        booking_id,
        amount,
        payment_method,
        payment_status,
        transaction_id
      )
      SELECT
        id,
        total_price,
        'VNPAY',
        'paid',
        ?
      FROM bookings
      WHERE id=?
      `,
      [
        vnp_TxnRef,
        vnp_TxnRef
      ]
    );

    db.query(
      `
      UPDATE bookings
      SET status='confirmed'
      WHERE id=?
      `,
      [vnp_TxnRef]
    );

    return res.json({
      message:
      "Payment Success"
    });

  }

  res.json({
    message:
    "Payment Failed"
  });

};
exports.getPayments =
(req,res)=>{

  const sql = `
    SELECT

      p.*,

      u.name,

      m.title,

      s.seat_number

    FROM payments p

    JOIN bookings b
      ON p.booking_id=b.id

    JOIN users u
      ON b.user_id=u.id

    JOIN seats s
      ON b.seat_id=s.id

    JOIN showtimes st
      ON b.showtime_id=st.id

    JOIN movies m
      ON st.movie_id=m.id

    ORDER BY
      p.created_at DESC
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
