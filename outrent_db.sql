-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3307
-- Generation Time: Nov 30, 2025 at 12:26 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.4.14

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `outrent_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `cache`
--

INSERT INTO `cache` (`key`, `value`, `expiration`) VALUES
('laravel-cache-BAhRxxfGKUWereGF', 's:7:\"forever\";', 2079409938);

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `category_id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`category_id`, `name`, `description`, `created_at`, `updated_at`) VALUES
(1, 'Tenda', 'Peralatan utama untuk tempat berlindung saat berkemah', NULL, NULL),
(2, 'Cooking Set', 'Kantong tidur agar tetap hangat saat malam di alam terbuka', NULL, NULL),
(3, 'Kompor', 'Peralatan memasak portable untuk kegiatan outdoor', NULL, NULL),
(4, 'Bag', 'Alas tidur agar lebih nyaman saat berkemah', NULL, NULL),
(5, 'Kursi Lipat', 'Sumber penerangan untuk malam hari di area perkemahan', NULL, NULL),
(7, 'Jaket', 'Jaket Outdoor', '2025-11-28 00:37:20', '2025-11-28 00:37:20');

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `items`
--

CREATE TABLE `items` (
  `item_id` bigint(20) UNSIGNED NOT NULL,
  `category_id` bigint(20) UNSIGNED NOT NULL,
  `item_name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `rental_price` decimal(10,2) NOT NULL,
  `stock` int(11) NOT NULL,
  `condition_status` enum('baru','baik','rusak') NOT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `items`
--

INSERT INTO `items` (`item_id`, `category_id`, `item_name`, `description`, `rental_price`, `stock`, `condition_status`, `image_url`, `created_at`, `updated_at`) VALUES
(1, 1, 'Tenda Dome 4 Orang', 'Tenda dome untuk 4 orang, tahan air', 75000.00, 10, 'baik', 'tenda.png', '2025-11-17 21:43:33', '2025-11-26 06:48:58'),
(2, 2, 'Peralatan Makan', 'Peralatan Makan untuk camping', 25000.00, 15, 'baru', 'kompor.png', '2025-11-17 21:43:33', '2025-11-25 00:58:59'),
(3, 5, 'Kursi Lipat', 'Kursi lipat yang bisa di lipat dan dibawa dengan mudah', 20000.00, 20, 'baik', 'kursi2.jpg', '2025-11-17 21:43:33', '2025-11-20 01:05:59'),
(4, 4, 'Carrier 20kg', 'Bag Carrier yang bisa memuat 20kg', 20000.00, 22, 'baik', 'carrier.png', '2025-11-17 21:43:33', '2025-11-22 22:39:38'),
(7, 4, 'Carrier 30Kg', 'Tas Carrier yang muat dengan kapasitas 30 Kg', 20000.00, 9, 'baik', 'items/j3eLM7jDhj2zCJuPI1JtU6ddR3oJrzEu8hm45SwT.jpg', '2025-11-19 05:46:49', '2025-11-19 05:46:49'),
(8, 3, 'Kompor Potabel Kecil', 'Kompok Portabel Kecil yang muat di bawa kemana mana', 70000.00, 15, 'baru', 'items/xB4mE4E1soRJ9rNJEc2YeECPWqaO3LxEtW2nfVog.jpg', '2025-11-19 05:47:43', '2025-11-19 05:47:43'),
(9, 1, 'Tenda 3 P', 'Tenda kapasitas 2 orang', 25000.00, 15, 'baru', 'items/XXffvu1mwVu3fCf1BkkeqWGvHK6Jv1LaRY9DI04i.webp', '2025-11-19 05:50:09', '2025-11-29 20:50:54'),
(10, 1, 'Tenda 2P', 'Tenda berkapasitas 2 orang, cocok untuk kamu yang akan hiking date dengan pasangan resmi kamuu', 22000.00, 10, 'baik', 'items/XYTWt12l764myqneuIOaZvZZbw6m74VNb9KP8aBB.webp', '2025-11-19 05:51:06', '2025-11-19 05:51:06'),
(11, 4, 'Sleeping Bag', 'Bag untuk meng hangantkan tidur mu di cuaca gunung yang ekstrim', 18000.00, 30, 'baru', 'items/x5PmwUFisy3Lo5m8ulQr6YtreEXHKSwr7A0Z1UVL.jpg', '2025-11-19 05:56:10', '2025-11-19 05:56:10'),
(12, 7, 'Jaket 1', 'Jaket Outdoor', 20000.00, 10, 'baik', 'items/cQaopZeHSavzSxNebHOdSgkbSoPWUAHl9Mj02kUw.jpg', '2025-11-28 00:38:38', '2025-11-28 00:38:38'),
(13, 7, 'Jaket 2', 'jaket Outdoor', 22000.00, 5, 'baru', 'items/W5KvAfhqVeQQ02k9iHCPF9GduzUnAInWSCgKpBNe.jpg', '2025-11-28 00:39:13', '2025-11-28 00:39:13'),
(14, 4, 'Sleeping Bag', 'Jaket atau bag untuk tidur', 10000.00, 20, 'baru', 'http://127.0.0.1:8000/storage/items/yuhs3whnhKCd3KguUy7pY6hm8VDQSSH48aq4TQZF.jpg', '2025-11-29 20:33:54', '2025-11-29 20:33:54');

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint(3) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2025_11_06_150725_create_categories_table', 1),
(5, '2025_11_06_150735_create_items_table', 1),
(6, '2025_11_06_150744_create_rentals_table', 1),
(7, '2025_11_06_150756_create_rental_details_table', 1),
(8, '2025_11_06_150816_create_return_items_table', 1),
(9, '2025_11_09_085602_create_personal_access_tokens_table', 1);

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) UNSIGNED NOT NULL,
  `name` text NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `rentals`
--

CREATE TABLE `rentals` (
  `rental_id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `phone_number` varchar(20) NOT NULL,
  `rental_date` date NOT NULL,
  `return_date` date NOT NULL,
  `total_price` decimal(10,2) NOT NULL,
  `status` enum('Pending','Dipinjam','Dikembalikan','Dibatalkan','Overdue') NOT NULL DEFAULT 'Pending',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `rentals`
--

INSERT INTO `rentals` (`rental_id`, `user_id`, `phone_number`, `rental_date`, `return_date`, `total_price`, `status`, `created_at`, `updated_at`) VALUES
(8, 1, '088298180773', '2025-11-19', '2025-11-20', 75000.00, 'Dikembalikan', '2025-11-18 20:52:39', '2025-11-18 21:19:02'),
(9, 6, '088298180773', '2025-11-19', '2025-11-21', 190000.00, 'Dikembalikan', '2025-11-18 22:31:55', '2025-11-22 22:39:38'),
(10, 2, '08882888288', '2025-11-19', '2025-11-21', 80000.00, 'Dikembalikan', '2025-11-18 23:22:56', '2025-11-18 23:23:59'),
(11, 7, '0832292912', '2025-11-19', '2025-11-20', 25000.00, 'Dikembalikan', '2025-11-19 02:17:04', '2025-11-20 01:04:47'),
(12, 6, '088298180773', '2025-11-19', '2025-11-20', 20000.00, 'Overdue', '2025-11-19 05:08:57', '2025-11-22 21:59:25'),
(13, 6, '088298180773', '2025-11-19', '2025-11-20', 20000.00, 'Dikembalikan', '2025-11-19 05:29:48', '2025-11-19 05:31:50'),
(14, 6, '088298180773', '2025-11-20', '2025-11-21', 65000.00, 'Dikembalikan', '2025-11-20 01:02:28', '2025-11-20 01:06:00'),
(15, 7, '923898319913', '2025-11-20', '2025-11-21', 20000.00, 'Overdue', '2025-11-20 01:04:03', '2025-11-22 21:59:25'),
(16, 6, '088298180773', '2025-11-23', '2025-11-24', 25000.00, 'Overdue', '2025-11-22 22:38:47', '2025-11-24 22:51:55'),
(18, 6, '088298180773', '2025-11-25', '2025-11-26', 25000.00, 'Overdue', '2025-11-25 00:58:59', '2025-11-26 05:55:53'),
(19, 6, '028292929292', '2025-11-26', '2025-11-28', 150000.00, 'Dikembalikan', '2025-11-26 06:46:53', '2025-11-26 06:48:58');

-- --------------------------------------------------------

--
-- Table structure for table `rental_details`
--

CREATE TABLE `rental_details` (
  `detail_id` bigint(20) UNSIGNED NOT NULL,
  `rental_id` bigint(20) UNSIGNED NOT NULL,
  `item_id` bigint(20) UNSIGNED NOT NULL,
  `quantity` int(11) NOT NULL,
  `subtotal` decimal(10,2) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `rental_details`
--

INSERT INTO `rental_details` (`detail_id`, `rental_id`, `item_id`, `quantity`, `subtotal`, `created_at`, `updated_at`) VALUES
(8, 8, 1, 1, 75000.00, '2025-11-18 20:52:39', '2025-11-18 20:52:39'),
(9, 9, 4, 1, 40000.00, '2025-11-18 22:31:55', '2025-11-18 22:31:55'),
(10, 9, 1, 1, 150000.00, '2025-11-18 22:31:55', '2025-11-18 22:31:55'),
(11, 10, 3, 1, 40000.00, '2025-11-18 23:22:56', '2025-11-18 23:22:56'),
(12, 10, 4, 1, 40000.00, '2025-11-18 23:22:56', '2025-11-18 23:22:56'),
(13, 11, 2, 1, 25000.00, '2025-11-19 02:17:04', '2025-11-19 02:17:04'),
(14, 13, 4, 1, 20000.00, '2025-11-19 05:29:48', '2025-11-19 05:29:48'),
(15, 14, 3, 1, 20000.00, '2025-11-20 01:02:28', '2025-11-20 01:02:28'),
(16, 14, 2, 1, 25000.00, '2025-11-20 01:02:28', '2025-11-20 01:02:28'),
(17, 14, 4, 1, 20000.00, '2025-11-20 01:02:28', '2025-11-20 01:02:28'),
(18, 15, 3, 1, 20000.00, '2025-11-20 01:04:03', '2025-11-20 01:04:03'),
(19, 16, 2, 1, 25000.00, '2025-11-22 22:38:47', '2025-11-22 22:38:47'),
(21, 18, 2, 1, 25000.00, '2025-11-25 00:58:59', '2025-11-25 00:58:59'),
(22, 19, 1, 1, 150000.00, '2025-11-26 06:46:53', '2025-11-26 06:46:53');

-- --------------------------------------------------------

--
-- Table structure for table `return_items`
--

CREATE TABLE `return_items` (
  `return_id` bigint(20) UNSIGNED NOT NULL,
  `rental_id` bigint(20) UNSIGNED NOT NULL,
  `return_date` date NOT NULL,
  `condition_note` text DEFAULT NULL,
  `fine_amount` decimal(10,2) NOT NULL DEFAULT 0.00,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `return_items`
--

INSERT INTO `return_items` (`return_id`, `rental_id`, `return_date`, `condition_note`, `fine_amount`, `created_at`, `updated_at`) VALUES
(2, 8, '2025-11-20', 'Baik', 0.00, '2025-11-18 21:19:01', '2025-11-18 21:19:01'),
(3, 8, '2025-11-20', 'Baik', 0.00, '2025-11-18 21:19:03', '2025-11-18 21:19:03'),
(4, 10, '2025-11-21', 'Baik', 0.00, '2025-11-18 23:23:58', '2025-11-18 23:23:58'),
(5, 13, '2025-11-20', 'Baik', 0.00, '2025-11-19 05:31:49', '2025-11-19 05:31:49'),
(6, 11, '2025-11-20', 'baik', 0.00, '2025-11-20 01:04:46', '2025-11-20 01:04:46'),
(9, 9, '2025-11-23', 'baik', -20000.00, '2025-11-22 22:39:38', '2025-11-22 22:39:38'),
(10, 19, '2025-11-29', 'Baik', -10000.00, '2025-11-26 06:48:58', '2025-11-26 06:48:58');

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('customer','admin') NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `role`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'Admin', 'admin@example.com', NULL, '$2y$12$knFlbmLqBAOB1ULVpyevXu4bEdIkrhB3ibNzbeMTiCA00Q7i4yZtq', 'admin', NULL, '2025-11-17 21:43:31', '2025-11-23 05:38:23'),
(2, 'Customer', 'customer@example.com', NULL, '$2y$12$aul3NrsLC6zkNJc5u72Jtut4lBWogrvTE/z9/lupNV8jy/X51D/4u', 'customer', NULL, '2025-11-17 21:43:32', '2025-11-23 05:41:07'),
(3, 'Citra Dewi', 'citra@example.com', NULL, '$2y$12$Ii5EG/FLFfQ9sqGxp8rRjOPXrGTxcmbHn4B4sboWoI5EB0hoDsx3i', 'customer', NULL, '2025-11-17 21:43:32', '2025-11-17 21:43:32'),
(4, 'Dedi Pratama', 'dedi@example.com', NULL, '$2y$12$2RG3uZtEOtR4dz1hicXvg.vgb4CpL7YjGheMj0OPNzZAmQPQX.E7i', 'customer', NULL, '2025-11-17 21:43:33', '2025-11-17 21:43:33'),
(5, 'Eka Lestari', 'eka@example.com', NULL, '$2y$12$qxHN48Fg56AQhHsSZkQPCeLCdVvNDuCmhXxC7VDiYHUwSRKr/Y/cG', 'customer', NULL, '2025-11-17 21:43:33', '2025-11-17 21:43:33'),
(6, 'Muhammad Yanwar', 'madyanwar10@gmail.com', NULL, '$2y$12$g./Mtkm7R7hIZeUuhmIk6.5IyOZrBCutQqF4fyKpqpzLemKB715oa', 'customer', NULL, '2025-11-17 22:24:11', '2025-11-17 22:24:11'),
(7, 'Sabrina Marliani', 'sabrina@example.com', NULL, '$2y$12$wotdY7Lv4ZRwYiYFIdjqGeUIS.YZsopG.dkio2UgTWn.WZxHqAKLW', 'customer', NULL, '2025-11-19 02:16:04', '2025-11-19 02:16:04');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`);

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`category_id`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `items`
--
ALTER TABLE `items`
  ADD PRIMARY KEY (`item_id`),
  ADD KEY `items_category_id_foreign` (`category_id`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`),
  ADD KEY `personal_access_tokens_expires_at_index` (`expires_at`);

--
-- Indexes for table `rentals`
--
ALTER TABLE `rentals`
  ADD PRIMARY KEY (`rental_id`),
  ADD KEY `rentals_user_id_foreign` (`user_id`);

--
-- Indexes for table `rental_details`
--
ALTER TABLE `rental_details`
  ADD PRIMARY KEY (`detail_id`),
  ADD KEY `rental_details_rental_id_foreign` (`rental_id`),
  ADD KEY `rental_details_item_id_foreign` (`item_id`);

--
-- Indexes for table `return_items`
--
ALTER TABLE `return_items`
  ADD PRIMARY KEY (`return_id`),
  ADD KEY `return_items_rental_id_foreign` (`rental_id`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `category_id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `items`
--
ALTER TABLE `items`
  MODIFY `item_id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `rentals`
--
ALTER TABLE `rentals`
  MODIFY `rental_id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `rental_details`
--
ALTER TABLE `rental_details`
  MODIFY `detail_id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT for table `return_items`
--
ALTER TABLE `return_items`
  MODIFY `return_id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `items`
--
ALTER TABLE `items`
  ADD CONSTRAINT `items_category_id_foreign` FOREIGN KEY (`category_id`) REFERENCES `categories` (`category_id`) ON DELETE CASCADE;

--
-- Constraints for table `rentals`
--
ALTER TABLE `rentals`
  ADD CONSTRAINT `rentals_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `rental_details`
--
ALTER TABLE `rental_details`
  ADD CONSTRAINT `rental_details_item_id_foreign` FOREIGN KEY (`item_id`) REFERENCES `items` (`item_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `rental_details_rental_id_foreign` FOREIGN KEY (`rental_id`) REFERENCES `rentals` (`rental_id`) ON DELETE CASCADE;

--
-- Constraints for table `return_items`
--
ALTER TABLE `return_items`
  ADD CONSTRAINT `return_items_rental_id_foreign` FOREIGN KEY (`rental_id`) REFERENCES `rentals` (`rental_id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
