CREATE DATABASE movie_booking_db;
USE movie_booking_db;
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM(
      'admin',
      'customer'
    ) DEFAULT 'customer',
    created_at TIMESTAMP
    DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE movies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    duration INT,
    genre VARCHAR(100),
    image VARCHAR(255),
    release_date DATE,
    created_at TIMESTAMP
    DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE cinemas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address TEXT,
    city VARCHAR(100),
    created_at TIMESTAMP
    DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE showtimes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    movie_id INT NOT NULL,
    cinema_id INT NOT NULL,
    start_time DATETIME NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP
    DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(movie_id)
    REFERENCES movies(id)
    ON DELETE CASCADE,
    FOREIGN KEY(cinema_id)
    REFERENCES cinemas(id)
    ON DELETE CASCADE
);
CREATE TABLE seats (
    id INT AUTO_INCREMENT PRIMARY KEY,
    showtime_id INT NOT NULL,
    seat_number VARCHAR(10) NOT NULL,
    status ENUM(
      'available',
      'booked'
    ) DEFAULT 'available',
    FOREIGN KEY(showtime_id)
    REFERENCES showtimes(id)
    ON DELETE CASCADE
);
CREATE TABLE bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    showtime_id INT NOT NULL,
    seat_id INT NOT NULL,
    total_price DECIMAL(10,2),
    status ENUM(
      'pending',
      'confirmed',
      'cancelled'
    ) DEFAULT 'pending',
    created_at TIMESTAMP
    DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id)
    REFERENCES users(id),
    FOREIGN KEY(showtime_id)
    REFERENCES showtimes(id),
    FOREIGN KEY(seat_id)
    REFERENCES seats(id)
);
CREATE TABLE payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id INT NOT NULL,
    amount DECIMAL(10,2),
    payment_method ENUM(
      'COD',
      'VNPAY'
    ) DEFAULT 'COD',
    payment_status ENUM(
      'unpaid',
      'paid',
      'failed'
    ) DEFAULT 'unpaid',
    transaction_id VARCHAR(255),
    created_at TIMESTAMP
    DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(booking_id)
    REFERENCES bookings(id)
    ON DELETE CASCADE
);
INSERT INTO movies
(
 title,
 description,
 duration,
 genre
)
VALUES
(
 'Avengers Endgame',
 'Marvel Movie',
 180,
 'Action'
);
INSERT INTO cinemas
(
 name,
 address,
 city
)
VALUES
(
 'CGV Vincom',
 'Ngo Quyen',
 'Da Nang'
);
INSERT INTO showtimes
(
 movie_id,
 cinema_id,
 start_time,
 price
)
VALUES
(
 1,
 1,
 '2026-07-01 19:00:00',
 120000
);
INSERT INTO seats
(
 showtime_id,
 seat_number
)
VALUES
(1,'A1'),
(1,'A2'),
(1,'A3'),
(1,'A4'),
(1,'A5');
SELECT
s.id,
m.title,
c.name,
s.start_time
FROM showtimes s
JOIN movies m
ON s.movie_id = m.id
JOIN cinemas c
ON s.cinema_id = c.id;