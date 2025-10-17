-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Oct 01, 2022 at 02:17 AM
-- Server version: 10.4.24-MariaDB
-- PHP Version: 8.1.6

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `sabzlearn_shop`
--

-- --------------------------------------------------------

--
-- Table structure for table `admins`
--

CREATE TABLE `admins` (
  `id` int(100) NOT NULL,
  `firstname` varchar(100) COLLATE utf8_general_ci NOT NULL,
  `lastname` varchar(100) COLLATE utf8_general_ci NOT NULL,
  `username` varchar(100) COLLATE utf8_general_ci NOT NULL,
  `password` varchar(100) COLLATE utf8_general_ci NOT NULL,
  `task` varchar(100) COLLATE utf8_general_ci NOT NULL,
  `img` varchar(100) COLLATE utf8_general_ci NOT NULL,
  `token` varchar(100) COLLATE utf8_general_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

--
-- Dumping data for table `admins`
--

INSERT INTO `admins` (`id`, `firstname`, `lastname`, `username`, `password`, `task`, `img`, `token`) VALUES
(1, 'Araz', 'Reyhani M.', 'araz_reyhani', '@Raz1818', 'Frontend and Devsecops Developer', '/img/1740412434598.jpg', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'),
(2, 'Mostafa', 'Hashempour', 'mosivation', 'www.mostafa', 'UI/UX Designer and Motion Graphist', '/img/51e1c1fc6f50743937e62fca9b942694_t.jpeg', 'G4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ'),
(3, 'Amirhossein', 'Barzgar K.', 'amir_kalashan', 'amir-1865', 'Backend Developer and Data Scientist', '/img/51e1c1fc6f50743937e62fca9b942694_t.jpeg', 'SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c');

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `id` int(100) NOT NULL,
  `title` varchar(100) COLLATE utf8_general_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`id`, `title`) VALUES
(1, 'Shoes'),
(2, 'Sweater-Shirt'),
(3, 'Jacket');

-- --------------------------------------------------------

--
-- Table structure for table `comments`
--

CREATE TABLE `comments` (
  `id` int(100) NOT NULL,
  `body` text COLLATE utf8_general_ci NOT NULL,
  `date` varchar(100) COLLATE utf8_general_ci NOT NULL,
  `hour` varchar(100) COLLATE utf8_general_ci NOT NULL,
  `userID` int(100) NOT NULL,
  `productID` int(100) NOT NULL,
  `is-reply` int(10) NOT NULL,
  `reply-id` int(100) NOT NULL,
  `isAccept` int(2) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

--
-- Dumping data for table `comments`
--

INSERT INTO `comments` (`id`, `body`, `date`, `hour`, `userID`, `productID`, `is-reply`, `reply-id`, `isAccept`) VALUES
(1, 'Hello, I am quite satisfied with this product.', '2025-07-12', '12:01', 2, 7, 0, 0, 0),
(2, 'Hello, unfortunately the quality was not good enough.', '2025-06-19', '18:09', 3, 2, 0, 0, 0),
(3, 'This product was very good. Thank you for your good site.', '2025-07-01', '01:19', 1, 3, 0, 0, 0);

-- --------------------------------------------------------

--
-- Table structure for table `offs`
--

CREATE TABLE `offs` (
  `id` int(100) NOT NULL,
  `code` varchar(100) COLLATE utf8_general_ci NOT NULL,
  `percent` int(100) NOT NULL,
  `adminID` int(100) NOT NULL,
  `productID` int(100) NOT NULL,
  `date` varchar(100) COLLATE utf8_general_ci NOT NULL,
  `isActive` int(10) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` int(100) NOT NULL,
  `productID` int(100) NOT NULL,
  `userID` int(100) NOT NULL,
  `date` varchar(100) COLLATE utf8_general_ci NOT NULL,
  `hour` varchar(100) COLLATE utf8_general_ci NOT NULL,
  `price` bigint(20) NOT NULL,
  `off` int(100) NOT NULL,
  `sale` bigint(20) NOT NULL,
  `popularity` int(100) NOT NULL,
  `count` bigint(20) NOT NULL,
  `sale_count` bigint(20) NOT NULL,
  `isActive` int(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int(100) NOT NULL,
  `title` varchar(100) COLLATE utf8_general_ci NOT NULL,
  `price` int(100) NOT NULL,
  `count` int(100) NOT NULL,
  `img` varchar(100) COLLATE utf8_general_ci NOT NULL,
  `popularity` int(100) NOT NULL,
  `sale` int(100) NOT NULL,
  `colors` int(100) NOT NULL,
  `productDesc` text COLLATE utf8_general_ci NOT NULL,
  `url` varchar(100) COLLATE utf8_general_ci NOT NULL,
  `categoryID` int(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `title`, `price`, `count`, `img`, `popularity`, `sale`, `colors`, `productDesc`, `url`, `categoryID`) VALUES
(1, 'Sweatshirt', 259, 102, '/img/photo_2024-07-23_20-28-13.jpg', 94, 1343, 3, 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur tenetur ut totam iure ratione. Quos, voluptate! Corporis tempore consectetur quia vero? Porro voluptates architecto laboriosam eius voluptate voluptatibus repellat optio, ut nostrum qui illum neque assumenda dolor minima sunt, explicabo dolorum sed soluta iusto nobis fuga corporis perspiciatis reprehenderit quas.', 'sweatshirt-1', 2),
(2, 'Windbreaker', 226, 190, '/img/photo_2024-07-25_17-51-48.jpg', 90, 3660, 4, 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur tenetur ut totam iure ratione. Quos, voluptate! Corporis tempore consectetur quia vero? Porro voluptates architecto laboriosam eius voluptate voluptatibus repellat optio, ut nostrum qui illum neque assumenda dolor minima sunt, explicabo dolorum sed soluta iusto nobis fuga corporis perspiciatis reprehenderit quas.', 'windbreaker-1', 3),
(3, 'Woolen Shirt', 311, 129, '/img/photo_2024-07-26_15-47-07.jpg', 82, 551, 1, 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur tenetur ut totam iure ratione. Quos, voluptate! Corporis tempore consectetur quia vero? Porro voluptates architecto laboriosam eius voluptate voluptatibus repellat optio, ut nostrum qui illum neque assumenda dolor minima sunt, explicabo dolorum sed soluta iusto nobis fuga corporis perspiciatis reprehenderit quas.', 'woolen-shirt', 2),
(4, 'Boots', 672, 91, '/img/photo_2024-07-28_17-21-08.jpg', 96, 358, 5, 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur tenetur ut totam iure ratione. Quos, voluptate! Corporis tempore consectetur quia vero? Porro voluptates architecto laboriosam eius voluptate voluptatibus repellat optio, ut nostrum qui illum neque assumenda dolor minima sunt, explicabo dolorum sed soluta iusto nobis fuga corporis perspiciatis reprehenderit quas.', 'boots-1', 1),
(5, 'Jean Coat', 258, 235, 'public/img/photo_2024-07-28_17-49-27.jpg', 84, 2310, 3, 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur tenetur ut totam iure ratione. Quos, voluptate! Corporis tempore consectetur quia vero? Porro voluptates architecto laboriosam eius voluptate voluptatibus repellat optio, ut nostrum qui illum neque assumenda dolor minima sunt, explicabo dolorum sed soluta iusto nobis fuga corporis perspiciatis reprehenderit quas.', 'jean-coat-1', 3),
(6, 'Sports Shoes', 750, 900, '/img/photo_2024-07-30_01-02-58.jpg', 76, 170, 1, 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur tenetur ut totam iure ratione. Quos, voluptate! Corporis tempore consectetur quia vero? Porro voluptates architecto laboriosam eius voluptate voluptatibus repellat optio, ut nostrum qui illum neque assumenda dolor minima sunt, explicabo dolorum sed soluta iusto nobis fuga corporis perspiciatis reprehenderit quas.', 'sports-shoes-1', 1),
(7, 'Jacket', 568, 313, '/img/photo_2024-08-10_20-33-13.jpg', 83, 1978, 1, 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur tenetur ut totam iure ratione. Quos, voluptate! Corporis tempore consectetur quia vero? Porro voluptates architecto laboriosam eius voluptate voluptatibus repellat optio, ut nostrum qui illum neque assumenda dolor minima sunt, explicabo dolorum sed soluta iusto nobis fuga corporis perspiciatis reprehenderit quas.', 'jacket-1', 3);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(100) NOT NULL,
  `firsname` varchar(100) COLLATE utf8_general_ci NOT NULL,
  `lastname` varchar(100) COLLATE utf8_general_ci NOT NULL,
  `username` varchar(100) COLLATE utf8_general_ci NOT NULL,
  `password` varchar(100) COLLATE utf8_general_ci NOT NULL,
  `phone` bigint(20) NOT NULL,
  `city` varchar(50) COLLATE utf8_general_ci NOT NULL,
  `email` varchar(50) COLLATE utf8_general_ci NOT NULL,
  `address` text COLLATE utf8_general_ci NOT NULL,
  `score` int(100) NOT NULL,
  `buy` bigint(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `firsname`, `lastname`, `username`, `password`, `phone`, `city`, `email`, `address`, `score`, `buy`) VALUES
(1, 'Hasan', 'Moheb', 'hasanmoheb', '19901432', 9129872314, 'Tabriz', 'hasan@gmail.com', 'Unit x, No.x, Beginning of xth St., x St., Tabriz, Ira', 98, 880),
(2, 'ali', 'Alipour', 'ali_34', 'www.ali34', 9921558293, 'Tehran', 'ali34@gmail.com', 'Unit x, No.x, Beginning of xth St., x St., Tehran, Ira', 31, 1280),
(3, 'Amirmohammad', 'Houshmand', 'amir_01', 'amir190012mo', 9943287617, 'Ardabil', 'amir@gmail.com', 'Unit x, No.x, Beginning of xth St., x St., Ardabil, Ira', 28, 854100);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admins`
--
ALTER TABLE `admins`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `comments`
--
ALTER TABLE `comments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `productID` (`productID`),
  ADD KEY `userID` (`userID`);

--
-- Indexes for table `offs`
--
ALTER TABLE `offs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `adminID` (`adminID`),
  ADD KEY `productID` (`productID`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `productID` (`productID`),
  ADD KEY `userID` (`userID`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`),
  ADD KEY `categoryID` (`categoryID`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admins`
--
ALTER TABLE `admins`
  MODIFY `id` int(100) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int(100) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `comments`
--
ALTER TABLE `comments`
  MODIFY `id` int(100) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `offs`
--
ALTER TABLE `offs`
  MODIFY `id` int(100) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(100) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int(100) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(100) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `comments`
--
ALTER TABLE `comments`
  ADD CONSTRAINT `comments_ibfk_1` FOREIGN KEY (`productID`) REFERENCES `products` (`id`),
  ADD CONSTRAINT `comments_ibfk_2` FOREIGN KEY (`userID`) REFERENCES `users` (`id`);

--
-- Constraints for table `offs`
--
ALTER TABLE `offs`
  ADD CONSTRAINT `offs_ibfk_1` FOREIGN KEY (`adminID`) REFERENCES `admins` (`id`),
  ADD CONSTRAINT `offs_ibfk_2` FOREIGN KEY (`productID`) REFERENCES `products` (`id`);

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`productID`) REFERENCES `products` (`id`),
  ADD CONSTRAINT `orders_ibfk_2` FOREIGN KEY (`userID`) REFERENCES `users` (`id`);

--
-- Constraints for table `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `products_ibfk_1` FOREIGN KEY (`categoryID`) REFERENCES `categories` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
