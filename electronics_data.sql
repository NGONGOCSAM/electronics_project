-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th1 06, 2026 lúc 02:25 PM
-- Phiên bản máy phục vụ: 10.4.32-MariaDB
-- Phiên bản PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `electronics_data`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `categorys`
--

CREATE TABLE `categorys` (
  `id` int(11) NOT NULL,
  `name_category` varchar(50) NOT NULL,
  `description` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `categorys`
--

INSERT INTO `categorys` (`id`, `name_category`, `description`) VALUES
(2, 'smart-phone', 'Các dòng điện thoại'),
(3, 'laptop', 'Các dòng sản phẩm laptop liên quan'),
(4, 'dong-ho-thong-minh', 'Dòng sản phẩm đồng hồ thông minh'),
(5, 'PC', 'Màn hình máy tính'),
(6, 'dong-ho', 'Đồng hồ đeo tay '),
(8, 'Phụ kiện', 'Các phụ kiện tiện ích'),
(9, 'tablet ', 'Sản phẩm máy tính bảng');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `company`
--

CREATE TABLE `company` (
  `id` int(11) NOT NULL,
  `name_company` varchar(20) DEFAULT NULL,
  `category_id` int(11) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `company`
--

INSERT INTO `company` (`id`, `name_company`, `category_id`, `created_at`, `updated_at`) VALUES
(1, 'iphone', 2, '2025-12-14 15:31:24', '2025-12-14 15:31:24'),
(3, 'samsung', 2, '2025-12-15 16:51:33', '2025-12-15 16:51:33'),
(4, 'vivo', 2, '2025-12-16 09:06:04', '2025-12-16 09:06:04'),
(5, 'oppo', 2, '2025-12-16 09:06:34', '2025-12-16 09:06:34'),
(6, 'realme', 2, '2025-12-16 09:07:05', '2025-12-16 09:07:05'),
(7, 'xiaomi', 2, '2025-12-16 09:08:37', '2025-12-16 09:08:37'),
(8, 'honor', 2, '2025-12-16 09:09:06', '2025-12-16 09:09:06'),
(9, 'Asus', 3, '2025-12-16 09:09:47', '2025-12-16 09:09:47'),
(10, 'Acer', 3, '2025-12-16 09:09:54', '2025-12-16 09:09:54'),
(11, 'Lenovo', 3, '2025-12-16 09:10:11', '2025-12-16 09:10:11'),
(12, 'msi', 3, '2025-12-16 09:10:38', '2025-12-16 09:10:38'),
(13, 'MacBook', 3, '2025-12-16 09:10:59', '2025-12-16 09:10:59'),
(14, 'Dell', 3, '2025-12-16 09:11:12', '2025-12-16 09:11:12'),
(15, 'Hp', 3, '2025-12-16 09:11:18', '2025-12-16 09:11:18'),
(16, 'Gaming', 3, '2025-12-16 09:11:51', '2025-12-16 09:11:51'),
(17, 'samsung', 9, '2025-12-16 09:13:01', '2025-12-16 09:13:01'),
(18, 'iPad', 9, '2025-12-16 09:13:19', '2025-12-16 09:13:19'),
(19, 'Lenono', 9, '2025-12-16 09:13:57', '2025-12-16 09:13:57'),
(20, 'xiaomi', 9, '2025-12-16 09:14:21', '2025-12-16 09:14:21'),
(21, 'oppo', 9, '2025-12-16 09:14:29', '2025-12-16 09:14:29'),
(22, 'honor', 9, '2025-12-16 09:14:39', '2025-12-16 09:14:39'),
(23, 'xiaomi', 4, '2025-12-16 09:16:58', '2025-12-16 09:16:58'),
(24, 'huawei', 4, '2025-12-16 09:17:21', '2025-12-16 09:17:21'),
(25, 'samsung', 4, '2025-12-16 09:17:30', '2025-12-16 09:17:30'),
(26, 'watch', 4, '2025-12-16 09:17:44', '2025-12-16 09:17:44'),
(27, 'garmin', 4, '2025-12-16 09:18:03', '2025-12-16 09:18:03'),
(32, 'Nam', 6, '2025-12-16 09:24:56', '2025-12-16 09:24:56'),
(33, 'Nữ', 6, '2025-12-16 09:25:07', '2025-12-16 09:25:07'),
(34, 'CITIZEN', 6, '2025-12-16 09:25:25', '2025-12-16 09:25:25'),
(35, 'CASIO', 6, '2025-12-16 09:25:41', '2025-12-16 09:25:41'),
(36, 'ELIO', 6, '2025-12-16 09:25:58', '2025-12-16 09:25:58'),
(37, 'MVW', 6, '2025-12-16 09:26:11', '2025-12-16 09:26:11'),
(38, 'ORIENT', 6, '2025-12-16 09:26:29', '2025-12-16 09:26:29'),
(39, 'G SHOCK', 6, '2025-12-16 09:27:00', '2025-12-16 09:27:00'),
(40, 'trẻ em', 6, '2025-12-16 09:27:26', '2025-12-16 09:27:26'),
(41, 'samsung', 5, '2025-12-16 09:29:55', '2025-12-16 09:29:55'),
(42, 'msi', 5, '2025-12-16 09:30:09', '2025-12-16 09:30:09'),
(43, 'asus', 5, '2025-12-16 09:30:21', '2025-12-16 09:30:21'),
(44, 'dell', 5, '2025-12-16 09:30:32', '2025-12-16 09:30:32'),
(45, 'xiaomi', 5, '2025-12-16 09:30:43', '2025-12-16 09:30:43'),
(46, 'Gaming', 5, '2025-12-16 09:30:54', '2025-12-16 09:30:54'),
(47, 'Văn phòng', 5, '2025-12-16 09:31:05', '2025-12-16 09:31:05'),
(48, 'Đồ họa', 5, '2025-12-16 09:31:36', '2025-12-16 09:31:36');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `customer`
--

CREATE TABLE `customer` (
  `id` int(11) NOT NULL,
  `full_name` varchar(50) NOT NULL,
  `gender` varchar(10) DEFAULT NULL,
  `phone_number` int(11) NOT NULL,
  `email` varchar(50) NOT NULL,
  `address` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `list_product`
--

CREATE TABLE `list_product` (
  `id` int(11) NOT NULL,
  `name_product` varchar(50) NOT NULL,
  `price_product` decimal(10,0) NOT NULL,
  `discount` int(11) DEFAULT NULL,
  `percent` int(11) DEFAULT NULL,
  `quantity` int(11) DEFAULT NULL,
  `img_product` text NOT NULL,
  `description` text DEFAULT NULL,
  `slug` varchar(40) DEFAULT NULL,
  `category_id` int(11) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `list_product`
--

INSERT INTO `list_product` (`id`, `name_product`, `price_product`, `discount`, `percent`, `quantity`, `img_product`, `description`, `slug`, `category_id`, `created_at`, `updated_at`) VALUES
(38, 'iPhone 16 128GB', 38990000, 0, 0, 20, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1765941076/images/d9pvyd3zw2akxmhqnvds.webp', 'iPhone 16 128GB', 'iphone-15-pro-max', 2, '2025-12-17 10:11:18', '2025-12-27 10:35:44'),
(39, 'iPhone 17 Pro 256GB', 34990000, 34640100, 1, 12, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1765942673/images/njgqv8vxp3bx9yphg1nn.jpg', 'iPhone 17 Pro 256GB', 'iPhone-17-Pro-256GB', 2, '2025-12-17 10:37:55', '2025-12-27 10:35:44'),
(40, 'OPPO Find X9 Pro 5G', 32990000, 0, 0, 78, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1765942767/images/kf7lnhe5pbkkma3hcavs.jpg', 'OPPO Find X9 Pro 5G', 'OPPO-Find-X9-Pro-5G', 2, '2025-12-17 10:39:29', '2025-12-27 10:35:44'),
(41, 'iphone 16 pro max', 31990000, 31350200, 2, 11, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1765942933/images/jjj93ifjv0ogvcytqoih.jpg', 'Iphone 16 pro max', 'iphone-16-pro-max', 2, '2025-12-17 10:40:57', '2025-12-27 10:35:44'),
(42, 'Samsung Galaxy Watch8 Classic', 12990000, 8833200, 32, 33, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1765959571/images/o9igobcselwxsxayxzib.jpg', 'Samsung Galaxy Watch8 Classic 46mm dây da', 'Samsung-Galaxy-Watch8-Classic', 4, '2025-12-17 15:19:33', '2025-12-27 10:35:44'),
(43, 'Samsung Galaxy S25 FE 5G', 16990000, 14271600, 16, 15, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1765959686/images/jyrkhpg7oio6ep0gyjhk.jpg', 'Samsung Galaxy S25 FE 5G', 'Samsung-Galaxy-S25-FE-5G', 2, '2025-12-17 15:21:28', '2025-12-27 10:35:44'),
(44, 'Samsung Galaxy A07', 3090000, 2595600, 16, 10, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1765960276/images/j2u6hiav7rvkigc4hcnd.jpg', 'Samsung Galaxy A07', 'Samsung-Galaxy-A07', 2, '2025-12-17 15:31:18', '2025-12-27 10:35:44'),
(45, 'realme C85 Pro', 6490000, 0, 0, 21, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766151116/images/jhoz0von4tqbkahf3jjx.jpg', 'realme C85 Pro', 'realme-C85-Pro', 2, '2025-12-19 20:31:58', '2025-12-27 10:35:44'),
(46, 'OPPO Find X8 Pro', 29450000, 23560000, 20, 23, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766216469/images/swmjz6bv9lssgxtdo5e7.jpg', 'OPPO Find X8 Pro', 'OPPO-Find-X8-Pro', 2, '2025-12-20 14:41:11', '2025-12-27 10:35:45'),
(47, 'Samsung Galaxy Z Fold7 5G', 41800000, 37202000, 11, 8, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766216708/images/eqkwk2bulhf33698bkmi.jpg', 'Samsung Galaxy Z Fold7 5G', 'Samsung-Galaxy-Z-Fold7-5G', 2, '2025-12-20 14:45:10', '2025-12-27 10:35:45'),
(48, ' vivo V60 5G', 15990000, 0, 0, 10, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766216805/images/fjfgajujvobadk78k8rv.jpg', ' vivo V60 5G', ' vivo-V60-5G', 2, '2025-12-20 14:46:49', '2025-12-27 10:35:45'),
(49, 'Vivo X300 Pro', 34990000, 0, 0, 7, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766216938/images/t6zxbvggfyv0fadc66eq.jpg', 'Vivo X300 Pro', 'Vivo-X300-Pro', 2, '2025-12-20 14:49:00', '2025-12-27 10:35:45'),
(50, 'HONOR 400 Pro 5G', 18650000, 0, 0, 15, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766217008/images/xb5u4yjr6rq6xm2vcyeu.jpg', 'HONOR 400 Pro 5G', 'HONOR-400-Pro-5G', 2, '2025-12-20 14:50:11', '2025-12-27 10:35:45'),
(51, 'iPhone 15 Plus 128GB', 19590000, 0, 0, 11, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766217055/images/gyxrnituuas6qfl1wl88.jpg', 'iPhone 15 Plus 128GB', 'iPhone-15-Plus-128GB', 2, '2025-12-20 14:50:56', '2025-12-27 10:37:25'),
(52, 'Xiaomi Redmi Note 14 Pro', 9320000, 7922000, 15, 9, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766217183/images/fy4vjbg1cgldzntrns1p.jpg', 'Xiaomi Redmi Note 14 Pro', 'Xiaomi-Redmi-Note-14-Pro', 2, '2025-12-20 14:53:05', '2025-12-27 10:37:25'),
(53, 'Xiaomi Redmi 13x', 4220000, 3840200, 9, 21, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766217285/images/hakbhmucqd5ktiakkln8.jpg', 'Xiaomi Redmi 13x', 'Xiaomi-Redmi-13x', 2, '2025-12-20 14:54:47', '2025-12-27 10:37:25'),
(54, 'OPPO Reno14 5G', 15500000, 0, 0, 9, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766217434/images/w4hfh8ijwmeotutmqr3t.jpg', 'OPPO Reno14 5G', 'OPPO-Reno14-5G', 2, '2025-12-20 14:57:16', '2025-12-27 10:37:25'),
(55, 'OPPO Reno13 F 5G ', 11780000, 11308800, 4, 14, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766217548/images/amq10tvdkvv0tfkpkcpd.jpg', 'OPPO Reno13 F 5G ', 'OPPO-Reno13-F-5G ', 2, '2025-12-20 14:59:09', '2025-12-27 10:37:25'),
(56, 'OPPO Find N3 Flip 5G ', 22580000, 13999600, 38, 18, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766217671/images/r5cqfxe4nw6xtqyprc4v.jpg', 'OPPO Find N3 Flip 5G ', 'OPPO-Find-N3-Flip-5G ', 2, '2025-12-20 15:01:13', '2025-12-27 10:37:25'),
(57, 'Samsung Galaxy Z Fold7 5G', 50990000, 44871200, 12, 21, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766217740/images/cais3hqtqfflg5fjgsw8.jpg', 'Samsung Galaxy Z Fold7 5G', 'Samsung-Galaxy-Z-Fold7-5G', 2, '2025-12-20 15:02:22', '2025-12-27 10:37:25'),
(59, 'Xiaomi 15T 5G', 14990000, 0, 0, 27, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766218015/images/isobt8zwfvc0fvylcxgj.jpg', 'Xiaomi 15T 5G', 'Xiaomi-15T-5G', 2, '2025-12-20 15:06:56', '2025-12-27 10:37:25'),
(60, 'iPhone 16 Pro Max 256GB', 33990000, 31610700, 7, 21, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766218095/images/x0f79hmhklmyc9wst5rz.jpg', 'iPhone 16 Pro Max 256GB', 'iPhone-16-Pro-Max-256GB', 2, '2025-12-20 15:08:17', '2025-12-27 10:37:25'),
(61, 'vivo V50 Lite 5G', 9810000, 9515700, 3, 20, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766218183/images/mzuyybigfg66r6fhfxqv.jpg', 'vivo V50 Lite 5G', 'vivo-V50-Lite-5G', 2, '2025-12-20 15:09:45', '2025-12-27 10:37:25'),
(62, 'Samsung Galaxy S24 5G', 20610000, 15663600, 24, 23, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766218265/images/iylxah1rzklrebvulzos.jpg', 'Samsung Galaxy S24 5G', 'Samsung-Galaxy-S24-5G', 2, '2025-12-20 15:11:06', '2025-12-27 10:37:25'),
(63, 'Samsung Galaxy A36 5G', 10110000, 8896800, 12, 25, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766218336/images/uwl0jtujccoldwkxvnqa.jpg', 'Samsung Galaxy A36 5G', 'Samsung-Galaxy-A36-5G', 2, '2025-12-20 15:12:18', '2025-12-27 10:37:25'),
(64, 'realme 15 5G 12GB', 11490000, 0, 0, NULL, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766218875/images/xibn127fqdz3lgwjpjcy.jpg', 'realme 15 5G 12GB', 'realme-15-5G-12GB', 2, '2025-12-20 15:21:17', '2025-12-27 10:31:02'),
(65, 'realme 15T 5G', 8890000, 0, 0, NULL, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766218953/images/psmufydqjt3fulp86v2e.jpg', 'realme 15T 5G', 'realme-15T-5G', 2, '2025-12-20 15:22:35', '2025-12-27 10:31:02'),
(66, 'realme 14 5G ', 10300000, 8858000, 14, NULL, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766219021/images/xsuvvm9krjnjo31vpi24.jpg', 'realme 14 5G ', 'realme-14-5G ', 2, '2025-12-20 15:23:43', '2025-12-27 10:31:02'),
(67, 'realme 14T 5G', 8140000, 6186400, 24, NULL, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766219105/images/lmttw1bgteymebjqaa7v.jpg', 'realme 14T 5G', 'realme-14T-5G ', 2, '2025-12-20 15:25:07', '2025-12-27 10:31:02'),
(68, 'realme 15 Pro 5G', 14990000, 0, 0, NULL, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766219182/images/dlslk40xl6wu1cpx6rjy.jpg', 'realme 15 Pro 5G', 'realme-15-Pro-5G', 2, '2025-12-20 15:26:24', '2025-12-27 10:31:02'),
(69, 'realme Note 70 4GB', 3090000, 0, 0, NULL, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766219249/images/hmixlkrbkuthrvquw9id.jpg', 'realme Note 70 4GB', 'realme-Note-70-4GB', 2, '2025-12-20 15:27:31', '2025-12-27 10:31:02'),
(70, 'realme C75x 8GB', 5200000, 0, 0, NULL, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766219311/images/iu2il69oeu2cgu3pqecq.jpg', 'realme C75x 8GB', 'realme-C75x-8GB', 2, '2025-12-20 15:28:33', '2025-12-27 10:31:02'),
(71, 'iPhone 16e 128GB', 16990000, 15291000, 10, NULL, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766219654/images/zrbbad2b2nvau14avvkw.jpg', 'iPhone 16e 128GB', 'iPhone-16e-128GB', 2, '2025-12-20 15:34:15', '2025-12-27 10:31:02'),
(72, 'iPhone 17 256GB', 24990000, 0, 0, NULL, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766219708/images/cqa1zqwmuavtdgncoek3.jpg', 'iPhone 17 256GB', 'iPhone-17-256GB', 2, '2025-12-20 15:35:10', '2025-12-27 10:31:02'),
(73, 'iPhone Air 256GB', 31990000, 31030300, 3, NULL, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766219777/images/pmx51gpnkhi5tndgclvk.jpg', 'iPhone Air 256GB', 'iPhone-Air-256GB', 2, '2025-12-20 15:36:18', '2025-12-27 10:31:02'),
(74, 'iPhone 16 128GB', 21990000, 21330300, 3, NULL, 'https://res.cloudinary.com/dilfkqhig/image/upload/v1766219846/images/y7nszfinfphnnaqa3em5.png', 'iPhone 16 128GB', 'iPhone-16-128GB', 2, '2025-12-20 15:37:28', '2025-12-27 10:31:02');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `orders`
--

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `customer_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `permission`
--

CREATE TABLE `permission` (
  `id` int(11) NOT NULL,
  `name_permission` varchar(20) DEFAULT NULL,
  `slug` varchar(20) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `update_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `product_images`
--

CREATE TABLE `product_images` (
  `id` int(11) NOT NULL,
  `product_id` int(11) DEFAULT NULL,
  `images_url` text DEFAULT NULL,
  `is_main` tinyint(1) DEFAULT NULL,
  `sort_order` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `product_related`
--

CREATE TABLE `product_related` (
  `id` int(11) NOT NULL,
  `product_id` int(11) DEFAULT NULL,
  `related_product_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `related_product`
--

CREATE TABLE `related_product` (
  `id` int(11) NOT NULL,
  `name_product` varchar(50) NOT NULL,
  `price_product` int(11) NOT NULL,
  `discount` int(11) NOT NULL,
  `percent` int(11) NOT NULL,
  `quantity` int(11) DEFAULT NULL,
  `img_product` text NOT NULL,
  `slug` text NOT NULL,
  `description` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `role`
--

CREATE TABLE `role` (
  `id` int(11) NOT NULL,
  `name_role` varchar(20) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `role_permission`
--

CREATE TABLE `role_permission` (
  `id` int(11) NOT NULL,
  `role_id` int(11) DEFAULT NULL,
  `permission_id` int(11) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `update_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `full_name` varchar(50) NOT NULL,
  `phone_number` varchar(11) NOT NULL,
  `gender` varchar(10) DEFAULT NULL,
  `account` varchar(20) DEFAULT NULL,
  `email` varchar(50) NOT NULL,
  `password` varchar(60) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `users`
--

INSERT INTO `users` (`id`, `full_name`, `phone_number`, `gender`, `account`, `email`, `password`) VALUES
(21, 'Ngô Ngọc Sâm', '09654416471', 'female', 'samngo', 'samngo999@gmail.com', '$2b$10$RKE/uaSfYwzkC'),
(40, 'Phan Hoàng Mai', '01234567889', 'female', NULL, 'maihue1@gmail.com', '$2b$10$DE9E9XTt7IFHJ'),
(41, 'Phan Kim Tuyến ', '09654416471', 'female', 'kimtuyen', 'tuyen@gmail.com', 'kimtuyen123'),
(43, 'Đỗ Thu Huyền', '0937308095', 'female', 'thuhuyen', 'huyen2008@gmail.com', '$2b$10$AWSi7v1c4Fcn6asnTgVZduQPIWxGFb0DpvZ4NWbDYanJBc6qtbRu6');

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `categorys`
--
ALTER TABLE `categorys`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `company`
--
ALTER TABLE `company`
  ADD PRIMARY KEY (`id`),
  ADD KEY `category_id` (`category_id`);

--
-- Chỉ mục cho bảng `customer`
--
ALTER TABLE `customer`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `list_product`
--
ALTER TABLE `list_product`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_listproduct_categorys` (`category_id`);

--
-- Chỉ mục cho bảng `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `customer_id` (`customer_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Chỉ mục cho bảng `permission`
--
ALTER TABLE `permission`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `product_images`
--
ALTER TABLE `product_images`
  ADD PRIMARY KEY (`id`),
  ADD KEY `product_id` (`product_id`);

--
-- Chỉ mục cho bảng `product_related`
--
ALTER TABLE `product_related`
  ADD PRIMARY KEY (`id`),
  ADD KEY `product_id` (`product_id`),
  ADD KEY `related_product_id` (`related_product_id`);

--
-- Chỉ mục cho bảng `related_product`
--
ALTER TABLE `related_product`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `role`
--
ALTER TABLE `role`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `role_permission`
--
ALTER TABLE `role_permission`
  ADD PRIMARY KEY (`id`),
  ADD KEY `role_id` (`role_id`),
  ADD KEY `permission_id` (`permission_id`);

--
-- Chỉ mục cho bảng `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `categorys`
--
ALTER TABLE `categorys`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT cho bảng `company`
--
ALTER TABLE `company`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=49;

--
-- AUTO_INCREMENT cho bảng `customer`
--
ALTER TABLE `customer`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT cho bảng `list_product`
--
ALTER TABLE `list_product`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=77;

--
-- AUTO_INCREMENT cho bảng `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT cho bảng `permission`
--
ALTER TABLE `permission`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `product_images`
--
ALTER TABLE `product_images`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `product_related`
--
ALTER TABLE `product_related`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `related_product`
--
ALTER TABLE `related_product`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `role`
--
ALTER TABLE `role`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `role_permission`
--
ALTER TABLE `role_permission`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=44;

--
-- Các ràng buộc cho các bảng đã đổ
--

--
-- Các ràng buộc cho bảng `company`
--
ALTER TABLE `company`
  ADD CONSTRAINT `company_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categorys` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `list_product`
--
ALTER TABLE `list_product`
  ADD CONSTRAINT `fk_listproduct_categorys` FOREIGN KEY (`category_id`) REFERENCES `categorys` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`customer_id`) REFERENCES `customer` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `orders_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `list_product` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `product_images`
--
ALTER TABLE `product_images`
  ADD CONSTRAINT `product_images_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `list_product` (`id`);

--
-- Các ràng buộc cho bảng `product_related`
--
ALTER TABLE `product_related`
  ADD CONSTRAINT `product_related_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `list_product` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `product_related_ibfk_2` FOREIGN KEY (`related_product_id`) REFERENCES `related_product` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `role_permission`
--
ALTER TABLE `role_permission`
  ADD CONSTRAINT `role_permission_ibfk_1` FOREIGN KEY (`role_id`) REFERENCES `role` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `role_permission_ibfk_2` FOREIGN KEY (`permission_id`) REFERENCES `permission` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
