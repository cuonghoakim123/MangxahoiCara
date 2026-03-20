-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th3 15, 2026 lúc 08:54 AM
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
-- Cơ sở dữ liệu: `cara_clone`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `admin_users`
--

CREATE TABLE `admin_users` (
  `id` varchar(36) NOT NULL,
  `firebase_uid` text NOT NULL,
  `email` varchar(255) NOT NULL,
  `display_name` varchar(255) DEFAULT NULL,
  `photo_url` text DEFAULT NULL,
  `role` varchar(50) NOT NULL DEFAULT 'user',
  `status` varchar(50) NOT NULL DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `bio` text DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `avatar_url` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `admin_users`
--

INSERT INTO `admin_users` (`id`, `firebase_uid`, `email`, `display_name`, `photo_url`, `role`, `status`, `created_at`, `updated_at`, `bio`, `location`, `avatar_url`) VALUES
('1bdb23d5-fa49-4156-a2ef-36d9f1bd0492', 'ab8aebe4-d7ef-4808-a5ab-27e9abb8fc79', 'viettrung13071998@gmail.com', 'admin6', NULL, 'admin', 'active', '2026-01-28 12:26:10', '2026-01-28 12:26:10', NULL, NULL, NULL),
('2aead90b-808d-4eab-9574-ce7d77a00ff0', '6f6ecbac-f971-480b-a6af-ad43f953cda1', 'vietdaito@local.com', 'vietdaito', NULL, 'user', 'active', '2026-01-28 10:57:56', '2026-01-28 10:57:56', NULL, NULL, NULL),
('2fd5e612-65e7-49d4-bf90-92c157093ede', '020fac13-2eb5-488d-b654-cc0912516a37', 'cuonghoakim1233@local.com', 'cuonghoakim1233', NULL, 'user', 'active', '2026-01-26 13:32:40', '2026-01-26 13:32:40', NULL, NULL, '/uploads/upload-1769434359130-531477009.png'),
('311330af-5742-48e0-bee6-3e870a38f9c6', 'd7c84925-1650-4b94-9cbe-166c0c053dc0', 'cuonghoakim123@local.com', 'cuonghoakim123', NULL, 'admin', 'active', '2026-01-28 10:57:56', '2026-01-28 11:08:06', NULL, NULL, NULL),
('3b0059ac-c604-4110-ab51-2a1b4eb10352', '966673d9-c8da-4ca8-b020-46bd61e1da1e', 'testadmin1233@gmail.com', 'testadmin1233', NULL, 'user', 'active', '2026-01-28 11:14:35', '2026-01-28 11:14:35', NULL, NULL, NULL),
('469c720c-5488-4ef2-8954-8919b080077d', '8bebcdc1-5018-4475-ab2d-cf790d090b33', 'vietvcl@gmail.com', 'Hoang Viet', NULL, 'admin', 'active', '2026-01-26 12:54:42', '2026-01-28 10:51:18', NULL, NULL, NULL),
('60690864-dbc6-4401-9058-48f522fc090e', 'a629062f-3459-497e-befc-44414cc41b64', 'cuong123@local.com', 'cuong123', NULL, 'user', 'active', '2026-01-28 10:57:56', '2026-01-28 12:23:19', NULL, NULL, '/uploads/upload-1769602996604-890783747.jpg'),
('6985dde0-1372-4d18-bece-5628c00cf4a9', '869233fd-7df6-48c0-992a-b6bf655f295a', 'admin@cara.com', 'Administrator', NULL, 'admin', 'active', '2026-01-28 08:43:42', '2026-01-28 08:43:42', NULL, NULL, NULL),
('81b80c8f-72c7-4754-946e-ee536b24ae04', 'deeb77b2-3565-464f-875f-8c2ba96b48fc', 'cuonghotran17022004@gmail.com', 'cuonghoakim1233', NULL, 'user', 'active', '2026-01-26 12:46:44', '2026-01-28 10:51:18', NULL, NULL, NULL),
('83fd01c9-78d2-414b-bab9-f3bd88fd1ae3', 'bcc5bb35-241d-456a-a393-08d22673a0a9', 'vc@gmail.com', 'admin2', NULL, 'admin', 'active', '2026-01-28 10:41:52', '2026-01-28 10:41:52', NULL, NULL, NULL),
('8f1b7330-922a-45df-8338-f0cd495218ed', 'fce3f427-6748-4ca6-9c6f-437a2650cc52', 'testadmin123@asd.com', 'testadmin123', NULL, 'admin', 'active', '2026-01-28 11:14:10', '2026-01-28 11:15:38', 'abc', NULL, '/uploads/upload-1769598930018-461554958.jpg'),
('900f7cb3-f637-45ad-b1c5-335003a2a652', '82dbfa61-3417-462c-9059-9bc94a47deeb', 'admin2@local.com', 'Nguyễn Hoàng Việt', NULL, 'user', 'active', '2026-01-28 10:44:34', '2026-01-28 10:44:34', NULL, NULL, NULL),
('bf88f411-7e9f-4dd7-bf33-21ae7e25566a', 'acc0bf19-2719-4407-9f33-510c52b7ef8d', 'linhheocute1704@gmail.com', 'cuonghoakim123321', NULL, 'admin', 'active', '2026-01-27 13:06:14', '2026-01-27 13:06:14', NULL, NULL, NULL),
('cae1a366-0aaa-491c-902b-4c99499f17d5', '1ed51c17-f398-4608-b5b6-97dad29afff2', 'cuonghoakim123321@local.com', 'cuonghoakim123321', NULL, 'user', 'active', '2026-01-28 07:22:37', '2026-01-28 08:51:45', NULL, NULL, '/uploads/upload-1769590302395-222076518.jpg'),
('e3fb4c0f-f3b0-4c71-83f2-8a965852d075', 'ae76c973-4e80-45cf-b00f-3cb0f836ab63', 'cuong123@gmail.com', 'cuong123', NULL, 'admin', 'active', '2026-01-28 10:36:03', '2026-01-28 10:36:03', NULL, NULL, NULL),
('fa0c9d06-11db-4de8-9874-a8a3b2b6a33f', '27453b27-98cf-429a-b02b-e1bdf65700c0', 'diamond@example.com', 'Việt Dái To', NULL, 'admin', 'active', '2026-01-20 06:29:52', '2026-01-27 15:08:36', 'vccaaaasdsa', NULL, '/uploads/upload-1769526513284-251052231.jpg');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `artworks`
--

CREATE TABLE `artworks` (
  `id` varchar(36) NOT NULL,
  `title` varchar(255) NOT NULL,
  `artist` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `image_url` text NOT NULL,
  `thumbnail_url` text DEFAULT NULL,
  `media_type` varchar(50) NOT NULL DEFAULT 'image',
  `likes` int(11) NOT NULL DEFAULT 0,
  `views` int(11) NOT NULL DEFAULT 0,
  `status` varchar(50) NOT NULL DEFAULT 'published',
  `scheduled_at` timestamp NULL DEFAULT NULL,
  `user_id` varchar(36) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `artworks`
--

INSERT INTO `artworks` (`id`, `title`, `artist`, `description`, `image_url`, `thumbnail_url`, `media_type`, `likes`, `views`, `status`, `scheduled_at`, `user_id`, `created_at`, `updated_at`) VALUES
('1183548945', 'Abstract Art', 'cuonghoakim123', 'Colorful abstract composition', 'https://picsum.photos/800/600?random=103', NULL, 'image', 3, 2, 'published', NULL, NULL, '2026-01-20 11:24:13', '2026-03-15 07:22:13'),
('1384753437', 'CCC', 'vietvuive', 'AAA', 'https://www.in.pro.vn/wp-content/uploads/2025/01/alt-text-hinh-anh-anime-nu-de-thuong-voi-doi-mat-to-tron-va-mai-toc-hong.webp', NULL, 'image', 0, 11, 'published', NULL, '27453b27-98cf-429a-b02b-e1bdf65700c0', '2026-01-27 09:08:00', '2026-03-15 07:29:33'),
('1484305457', 'téassadsd', 'vietdaito1', 'vcccvv', '/uploads/upload-1769432894934-627958121.jpg', NULL, 'image', 2, 0, 'published', NULL, '6f6ecbac-f971-480b-a6af-ad43f953cda1', '2026-01-26 13:08:18', '2026-03-15 07:22:13'),
('1504872650', 'Abstract Portrait', 'Jane Smith', 'Modern abstract portrait', 'https://picsum.photos/800/600?random=2', NULL, 'image', 189, 893, 'published', NULL, NULL, '2026-01-19 15:20:17', '2026-03-15 07:22:13'),
('1508794923', 'Character Design', 'Tom Wilson', 'Fantasy character concept art', 'https://picsum.photos/800/600?random=5', NULL, 'image', 892, 3246, 'published', NULL, NULL, '2026-01-19 23:20:17', '2026-03-15 07:52:26'),
('1509363390', 'vcvcvvc', 'admin2', 'vccvcvcvcvvc', '/uploads/upload-1769596972350-726123489.jpg', NULL, 'image', 1, 4, 'published', NULL, '82dbfa61-3417-462c-9059-9bc94a47deeb', '2026-01-28 10:43:05', '2026-03-15 07:22:13'),
('1509508692', '111', 'cuonghoakim123321', 'das', '/uploads/upload-1769596228998-947454349.jpg', NULL, 'image', 0, 1, 'published', NULL, '1ed51c17-f398-4608-b5b6-97dad29afff2', '2026-01-28 10:30:35', '2026-03-15 07:22:13'),
('1587490081', 'Next on the #DodgersLoveLA Community Tour, Dodger Alumni Matt Luke stopped by Adrian\'s Place to host an art workshop', 'vietvuive', 'dsa', 'https://www.vietnamworks.com/hrinsider/wp-content/uploads/2023/12/hinh-anh-cute-anime-001.jpg', NULL, 'image', 0, 5, 'published', NULL, '27453b27-98cf-429a-b02b-e1bdf65700c0', '2026-01-28 01:27:00', '2026-03-15 07:22:13'),
('2014339805', 'New', 'Anonymous', 'aaa', '/uploads/upload-1769526078693-486018014.png', NULL, 'image', 0, 0, 'published', NULL, NULL, '2026-01-27 08:01:00', '2026-03-15 07:22:13'),
('2045124995', 'nhúng user', 'cuong123', 'nhúng user', 'https://www.youtube.com/embed/hyCti7gvwfA', 'https://i.pinimg.com/originals/f4/01/b6/f401b68c4ae8f644c5bd801127e3a8dd.jpg', 'video', 0, 4, 'published', NULL, 'a629062f-3459-497e-befc-44414cc41b64', '2026-01-28 10:42:11', '2026-03-15 07:36:06'),
('2059062516', 'BCN', 'cuong123', 'dsa', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwDiPTqznpjdY1HYH5SNlkGYa2QUCRlivosQ&s', NULL, 'image', 0, 2, 'published', NULL, 'a629062f-3459-497e-befc-44414cc41b64', '2026-03-15 07:25:31', '2026-03-15 07:35:55'),
('2989157318', 'MMM', 'cuong123', 'ADF', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVun6kN--Q1pumBkNFVvnzPCTW1nx66Cb1IA&s', NULL, 'image', 0, 1, 'published', NULL, 'a629062f-3459-497e-befc-44414cc41b64', '2026-03-15 00:37:00', '2026-03-15 07:37:32'),
('3058393698', 'Diamond', 'cuonghoakim123', 'Hay', 'https://www.youtube.com/watch?v=h2_ETjsvh5o', NULL, 'video', 0, 4, 'published', NULL, '27453b27-98cf-429a-b02b-e1bdf65700c0', '2026-01-20 01:37:00', '2026-03-15 07:22:13'),
('3073344123', 'ABCD', 'vietvuive', 'ABDC', 'https://www.youtube.com/embed/ar0pzzIVd3I', 'https://thuthuatnhanh.com/wp-content/uploads/2019/08/hinh-girl-deo-kinh-cute-580x580.jpg', 'video', 0, 3, 'published', NULL, '27453b27-98cf-429a-b02b-e1bdf65700c0', '2026-01-28 01:46:00', '2026-03-15 07:22:13'),
('3165529957', 'Cyberpunk City', 'Alex Chen', 'Futuristic cyberpunk cityscape', 'https://picsum.photos/800/600?random=3', NULL, 'image', 569, 2341, 'published', NULL, NULL, '2026-01-20 01:20:17', '2026-03-15 07:22:13'),
('3233935123', 'Digital Landscape', 'John Doe', 'A beautiful digital landscape painting', 'https://picsum.photos/800/600?random=1', NULL, 'image', 245, 1203, 'published', NULL, NULL, '2026-01-19 07:20:17', '2026-03-15 07:22:13'),
('3287194985', 'Instructions on how to make a birthday cake for your girlfriend.', 'vietvuive', 'vcvc', 'https://www.youtube.com/watch?v=1R3uWlOj-YE', '/uploads/upload-1769594416912-110013582.jpg', 'video', 0, 7, 'published', NULL, '27453b27-98cf-429a-b02b-e1bdf65700c0', '2026-01-28 10:00:20', '2026-03-15 07:22:13'),
('3348193252', 'AAA', 'Anonymous', 'aaa', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI_MohiVFD2TrbwT6TRg59X35WK0odwOYEJg&s', NULL, 'image', 0, 0, 'published', NULL, NULL, '2026-01-27 08:59:00', '2026-03-15 07:22:13'),
('3712423522', 'AAA', 'cuonghoakim12321', 'BBB', '/uploads/upload-1769432653263-178775964.png', NULL, 'image', 0, 2, 'published', NULL, 'd7c84925-1650-4b94-9cbe-166c0c053dc0', '2026-01-26 06:05:00', '2026-03-15 07:24:04'),
('3780114058', 'New onew', 'cuong123', 'dsa', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3O-bexIKpebMvafN6uHwYnZ2Gq6Sb4Vea7g&s', NULL, 'image', 0, 2, 'published', NULL, 'a629062f-3459-497e-befc-44414cc41b64', '2026-03-13 03:05:13', '2026-03-15 07:18:34'),
('3822820791', 'NEW MÚP VIDEO', 'testadmin123', 'https://www.anhnghethuatdulich.com/wp-content/uploads/2025/08/gai-xinh-2k11-1.jpg', 'https://www.youtube.com/embed/7L9XBTsYNb4', 'https://www.anhnghethuatdulich.com/wp-content/uploads/2025/08/gai-xinh-2k11-1.jpg', 'video', 0, 2, 'published', NULL, 'fce3f427-6748-4ca6-9c6f-437a2650cc52', '2026-01-28 05:20:00', '2026-03-15 07:22:13'),
('3895088691', 'aaa', 'bbb', 'ccc', 'https://cdn-media.sforum.vn/storage/app/media/anh-dep-83.jpg', NULL, 'image', 3, 0, 'published', NULL, '27453b27-98cf-429a-b02b-e1bdf65700c0', '2026-01-19 05:20:17', '2026-03-15 07:22:13'),
('4678740942', 'Character Design', 'Tom Wilson', 'Fantasy character concept art', 'https://picsum.photos/800/600?random=5', NULL, 'image', 891, 3246, 'published', NULL, NULL, '2026-01-19 09:20:17', '2026-03-15 07:24:09'),
('4829016431', 'vccvvc', 'vietvuive', 'vcvccvvcvccv2311', 'https://www.wikihow.com/images/thumb/f/fc/Get-the-URL-for-Pictures-Step-1-Version-6.jpg/v4-728px-Get-the-URL-for-Pictures-Step-1-Version-6.jpg.webp', NULL, 'image', 0, 0, 'published', NULL, '27453b27-98cf-429a-b02b-e1bdf65700c0', '2023-02-20 12:31:00', '2026-03-15 07:22:13'),
('5260030203', 'T1 Faker', 'vietvuive', '1 sự miêu tả ', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIIefjJ37gOCi5Le258smG2CQtlF_E7hO4cw&s', NULL, 'image', 2, 4, 'published', NULL, '27453b27-98cf-429a-b02b-e1bdf65700c0', '2026-01-26 05:22:00', '2026-03-15 07:22:13'),
('5336014548', 'dsad', 'vietvuive', 'dasda', 'https://www.youtube.com/embed/3uYdBxvDKwE', NULL, 'video', 0, 5, 'published', NULL, '27453b27-98cf-429a-b02b-e1bdf65700c0', '2026-01-28 03:24:00', '2026-03-15 07:22:13'),
('5470490493', 'Sunset Landscape', 'cuonghoakim123', 'Beautiful sunset over mountains', 'https://picsum.photos/800/600?random=101', NULL, 'image', 0, 0, 'published', NULL, NULL, '2026-01-20 11:24:13', '2026-03-15 07:22:13'),
('5477929907', 'BBB', 'Anonymous', 'dsad', 'https://i.pinimg.com/736x/c7/9b/19/c79b1980a82660f4fd09016d956450c6.jpg', NULL, 'image', 0, 3, 'published', NULL, NULL, '2026-01-27 09:04:00', '2026-03-15 07:52:04'),
('5890706751', 'ádadsadasd', 'admin2', 'ádasda', '/uploads/upload-1769597116228-148377503.jpg', NULL, 'image', 8, 9, 'published', NULL, '82dbfa61-3417-462c-9059-9bc94a47deeb', '2026-01-28 10:45:20', '2026-03-15 07:22:13'),
('6180444914', 'TEst', 'TEST', 'HAY', 'https://www.youtube.com/watch?v=VrSHS4FRHdg', NULL, 'video', 0, 0, 'published', NULL, '27453b27-98cf-429a-b02b-e1bdf65700c0', '2026-01-19 21:20:17', '2026-03-15 07:22:13'),
('6215600980', 'Nature Study', 'Maria Garcia', 'Detailed nature illustration', 'https://picsum.photos/800/600?random=4', NULL, 'image', 423, 1569, 'published', NULL, NULL, '2026-01-19 11:20:17', '2026-03-15 07:24:07'),
('6522504445', 'Nature Study', 'Maria Garcia', 'Detailed nature illustration', 'https://picsum.photos/800/600?random=4', NULL, 'image', 423, 1567, 'published', NULL, NULL, '2026-01-19 01:20:17', '2026-03-15 07:22:13'),
('7089132330', 'Digital Landscape', 'John Doe', 'A beautiful digital landscape painting', 'https://picsum.photos/800/600?random=1', NULL, 'image', 245, 1203, 'published', NULL, NULL, '2026-01-19 17:20:17', '2026-03-15 07:22:13'),
('7196511627', 'NEW MÚP', 'testadmin123', 'https://bosch-hanoi.com.vn/wp-content/uploads/2025/04/100-anh-con-gai-xinh-dang-yeu-bo-suu-tap-hinh-anh-dep-va-doc-dao-3379.jpg', 'https://bosch-hanoi.com.vn/wp-content/uploads/2025/04/100-anh-con-gai-xinh-dang-yeu-bo-suu-tap-hinh-anh-dep-va-doc-dao-3379.jpg', NULL, 'image', 0, 3, 'published', NULL, 'fce3f427-6748-4ca6-9c6f-437a2650cc52', '2026-01-28 05:18:00', '2026-03-15 07:22:13'),
('7551460504', 'Portrait Study', 'cuonghoakim123', 'Character portrait', 'https://picsum.photos/800/600?random=104', NULL, 'image', 0, 0, 'published', NULL, NULL, '2026-01-20 11:24:13', '2026-03-15 07:22:13'),
('7647479011', 'Abstract Portrait', 'Jane Smith', 'Modern abstract portrait', 'https://picsum.photos/800/600?random=2', NULL, 'image', 189, 894, 'published', NULL, NULL, '2026-01-18 23:20:17', '2026-03-15 07:52:22'),
('7691317379', 'Newtestadmin123321', 'testadmin123', 'Newtestadmin123', 'https://img.tripi.vn/cdn-cgi/image/width=700,height=700/https://gcs.tripi.vn/public-tripi/tripi-feed/img/486708ovd/anh-mo-ta.png', NULL, 'image', 2, 6, 'published', NULL, 'fce3f427-6748-4ca6-9c6f-437a2650cc52', '2026-01-28 04:16:00', '2026-03-15 07:22:13'),
('7897856981', 'nhúng video', 'Anonymous', 'aaaa', 'https://www.youtube.com/embed/Q-EmURk93f8', NULL, 'video', 1, 4, 'published', NULL, NULL, '2026-01-27 08:07:00', '2026-03-15 07:22:13'),
('8096015129', 'test', 'test', 'hay', 'https://www.youtube.com/watch?v=VrSHS4FRHdg', NULL, 'video', 0, 0, 'published', NULL, '27453b27-98cf-429a-b02b-e1bdf65700c0', '2026-01-19 19:20:17', '2026-03-15 07:22:13'),
('8148336514', 'sadsad', 'vietvuive', 'asdsa', 'https://www.youtube.com/embed/3uYdBxvDKwE', '/uploads/upload-1769595608376-549266504.jpg', 'video', 0, 3, 'published', NULL, '27453b27-98cf-429a-b02b-e1bdf65700c0', '2026-01-28 03:20:00', '2026-03-15 07:22:13'),
('8357010003', 'TMYCHAN18', 'vietcute', 'Đứng đầu chuỗi thức ăn', '/uploads/upload-1769435368458-456034558.jpg', NULL, 'image', 1, 2, 'published', NULL, '27453b27-98cf-429a-b02b-e1bdf65700c0', '2026-01-26 13:49:43', '2026-03-15 07:44:56'),
('8751836503', 'PPP', 'cuong123', 'asd', 'https://cdn.kienthuc.net.vn/images/cf739f51f3276a5be16e9cbb75eb67056ecb9f1505774a3218c0cba5d75f88bc0801c710191e0c245028f2cb2a5728ed7ca52941d015e1e939f6fc761249f8b7d4082cd7dcaf8d47b6425bcfd176aede6caaf45458d56407db078b3ac478055623a6bf54429bbb1d080ce151fa37fac7/danh-tinh-hai-co-gai-xinh-dep-giau-co-ai-cung-nguong-mo.png', NULL, 'image', 1, 2, 'published', NULL, 'a629062f-3459-497e-befc-44414cc41b64', '2026-03-15 00:30:00', '2026-03-15 07:44:30'),
('9403413735', 'Cyberpunk City', 'Alex Chen', 'Futuristic cyberpunk cityscape', 'https://picsum.photos/800/600?random=3', NULL, 'image', 567, 2341, 'published', NULL, NULL, '2026-01-19 13:20:17', '2026-03-15 07:22:13'),
('9453482222', 'KKK', 'cuong123', 'dasd', 'https://cdnphoto.dantri.com.vn/8-MpGec-uD4_gxVCv8rLBNhxAbk=/thumb_w/960/2020/12/16/ngam-dan-hot-girl-xinh-dep-noi-bat-nhat-nam-2020-docx-1608126694049.jpeg', NULL, 'image', 1, 1, 'published', NULL, 'a629062f-3459-497e-befc-44414cc41b64', '2026-03-15 00:52:00', '2026-03-15 07:53:04'),
('9512418146', 'New one yt', 'cuong123', 'haha', 'https://www.youtube.com/embed/-Qvl9CRdX14', NULL, 'video', 0, 0, 'published', NULL, 'a629062f-3459-497e-befc-44414cc41b64', '2026-03-13 03:06:11', '2026-03-15 07:22:13'),
('9671014196', 'LLL', 'cuong123', 'ADS', 'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F914190147900600%2F&show_text=false&width=267&t=0', NULL, 'video', 1, 1, 'published', NULL, 'a629062f-3459-497e-befc-44414cc41b64', '2026-03-15 00:38:00', '2026-03-15 07:51:41'),
('9695610161', 'Test', 'Test', 'Hay', 'https://www.youtube.com/watch?v=VrSHS4FRHdg', NULL, 'video', 0, 1, 'published', NULL, '27453b27-98cf-429a-b02b-e1bdf65700c0', '2026-01-19 03:20:17', '2026-03-15 07:22:13'),
('9854685945', 'Urban Photography', 'cuonghoakim123', 'City streets at night', 'https://picsum.photos/800/600?random=102', NULL, 'image', 4, 1, 'published', NULL, NULL, '2026-01-20 11:24:13', '2026-03-15 07:22:13');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `blog_posts`
--

CREATE TABLE `blog_posts` (
  `id` varchar(36) NOT NULL,
  `title` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `content` text NOT NULL,
  `excerpt` text DEFAULT NULL,
  `cover_image` text DEFAULT NULL,
  `author_id` varchar(36) DEFAULT NULL,
  `status` varchar(50) NOT NULL DEFAULT 'draft',
  `published_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `blog_posts`
--

INSERT INTO `blog_posts` (`id`, `title`, `slug`, `content`, `excerpt`, `cover_image`, `author_id`, `status`, `published_at`, `created_at`, `updated_at`) VALUES
('6fa131ce-a4ab-45aa-8955-0692ce0303bc', 'cuonghoakim123', 'cuonghoakim123', 'hay', 'abc', 'https://i.pinimg.com/736x/42/a1/06/42a1068eb0bcdb65da6e60bf49af66fe.jpg', '27453b27-98cf-429a-b02b-e1bdf65700c0', 'published', '2026-01-20 02:03:54', '2026-01-20 09:03:54', '2026-01-20 09:03:54'),
('75685f38-f5c2-11f0-8a4f-d493900d362c', 'Welcome to Cara', 'welcome-to-cara', 'Welcome to Cara, the platform for artists...', 'Introduction to Cara platform', 'https://images2.thanhnien.vn/528068263637045248/2024/1/25/e093e9cfc9027d6a142358d24d2ee350-65a11ac2af785880-17061562929701875684912.jpg', NULL, 'published', '2026-01-20 02:15:27', '2026-01-20 05:39:59', '2026-01-20 09:15:27'),
('75686122-f5c2-11f0-8a4f-d493900d362c', 'Digital Art Tips', 'digital-art-tips', 'Here are some tips for digital artists...', 'Tips and tricks for digital art', NULL, NULL, 'published', '2026-01-20 05:39:59', '2026-01-20 05:39:59', '2026-01-20 05:39:59'),
('756861bc-f5c2-11f0-8a4f-d493900d362c', 'Community Guidelines', 'community-guidelines', 'Our community guidelines...', 'How to be a good community member', NULL, NULL, 'published', '2026-01-20 05:39:59', '2026-01-20 05:39:59', '2026-01-20 05:39:59');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `comments`
--

CREATE TABLE `comments` (
  `id` varchar(36) NOT NULL,
  `artwork_id` varchar(36) NOT NULL,
  `user_id` varchar(36) NOT NULL,
  `username` varchar(255) NOT NULL,
  `content` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `comments`
--

INSERT INTO `comments` (`id`, `artwork_id`, `user_id`, `username`, `content`, `created_at`, `updated_at`) VALUES
('4b2d31bb-ee87-4f1e-9366-a117b7ea36aa', '2045124995', 'a629062f-3459-497e-befc-44414cc41b64', 'cuong123', 'bbb', '2026-01-28 10:42:33', '2026-03-15 07:22:13'),
('50bc4478-2aef-42c1-b5c1-f6067f73faf6', '5890706751', 'fce3f427-6748-4ca6-9c6f-437a2650cc52', 'testadmin123', 'aaa', '2026-01-28 12:10:16', '2026-03-15 07:22:13'),
('67676236-5f2e-451c-9303-30c939d34fb2', '1587490081', '27453b27-98cf-429a-b02b-e1bdf65700c0', 'vietvuive', 'bb', '2026-01-28 08:32:15', '2026-03-15 07:22:13'),
('6a71390d-b234-4533-a613-eb8089ae4915', '7691317379', 'fce3f427-6748-4ca6-9c6f-437a2650cc52', 'testadmin123', 'bbb', '2026-01-28 11:17:06', '2026-03-15 07:22:13'),
('808e350d-bb32-45ce-a8b4-cc0ca4deb806', '9f2af05c-5323-4272-b4d8-24dcb4dd4b83', '27453b27-98cf-429a-b02b-e1bdf65700c0', 'vietvuive', 'aaa', '2026-01-20 09:41:45', '2026-01-26 15:11:04'),
('848105ce-1da7-4ae5-be2c-abdcee590047', '1509363390', 'a629062f-3459-497e-befc-44414cc41b64', 'cuong123', 'bb', '2026-01-28 12:23:45', '2026-03-15 07:22:13'),
('9c71fa5e-3a6a-43e7-bd3f-15ede8122491', '3895088691', '27453b27-98cf-429a-b02b-e1bdf65700c0', 'vietvuive', 'a', '2026-01-20 08:02:57', '2026-03-15 07:22:13'),
('9ea3ab5b-23bc-4c25-9753-eb486a67a6a6', '8751836503', 'a629062f-3459-497e-befc-44414cc41b64', 'cuong123', 'aa', '2026-03-15 07:44:28', '2026-03-15 07:44:28'),
('b2307b71-6dd7-4e5c-a53e-bc85723629b5', '1484305457', '6f6ecbac-f971-480b-a6af-ad43f953cda1', 'vietdaito', 'vc', '2026-01-26 13:11:12', '2026-03-15 07:22:13'),
('bb7e3a13-3319-421d-b526-3dcde24596f4', '5890706751', 'fce3f427-6748-4ca6-9c6f-437a2650cc52', 'testadmin123', 'bbb', '2026-01-28 12:13:00', '2026-03-15 07:22:13'),
('d9d3f5de-006a-4e5c-82e8-10e2cc5d815d', '1587490081', '27453b27-98cf-429a-b02b-e1bdf65700c0', 'vietvuive', 'bbb', '2026-01-28 08:27:38', '2026-03-15 07:22:13'),
('f9ef2da5-c094-4c94-bbc5-2899b352ce58', '3165529957', '27453b27-98cf-429a-b02b-e1bdf65700c0', 'vietvuive', 'aaa', '2026-01-20 07:30:12', '2026-03-15 07:22:13');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `follows`
--

CREATE TABLE `follows` (
  `id` varchar(36) NOT NULL,
  `follower_username` varchar(255) NOT NULL,
  `following_username` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `follows`
--

INSERT INTO `follows` (`id`, `follower_username`, `following_username`, `created_at`) VALUES
('003b7572-cbb8-42b8-930f-145d5d9ba1ff', 'alexchen', 'vietvuive', '2026-01-20 11:30:11'),
('02abe073-8aa0-4ca7-9c2b-f30cdaac9ead', 'vietvuive', 'johndoe', '2026-01-20 11:30:11'),
('63ef9eec-9bc9-4135-a0ee-62ed4ba158a8', 'janesmith', 'vietvuive', '2026-01-20 11:30:11'),
('82bb4bb5-85ad-4389-b77f-9494951d5160', 'vietvuive', 'tomwilson', '2026-01-20 11:30:11'),
('f48872b1-e68f-4489-9246-b59ce264166e', 'johndoe', 'vietvuive', '2026-01-20 11:30:11'),
('fb076684-c4bc-4c05-b290-c65afac9116d', 'vietvuive', 'alexchen', '2026-01-20 11:30:11'),
('fb7b363b-ef7e-4ba2-a620-2c2fb3c25f97', 'tomwilson', 'vietvuive', '2026-01-20 11:30:11');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `job_listings`
--

CREATE TABLE `job_listings` (
  `id` varchar(36) NOT NULL,
  `title` varchar(255) NOT NULL,
  `company` varchar(255) NOT NULL,
  `location` varchar(255) NOT NULL,
  `type` varchar(50) NOT NULL,
  `description` text NOT NULL,
  `requirements` text DEFAULT NULL,
  `salary` varchar(100) DEFAULT NULL,
  `apply_url` text DEFAULT NULL,
  `status` varchar(50) NOT NULL DEFAULT 'active',
  `posted_by` varchar(36) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `job_listings`
--

INSERT INTO `job_listings` (`id`, `title`, `company`, `location`, `type`, `description`, `requirements`, `salary`, `apply_url`, `status`, `posted_by`, `created_at`, `updated_at`) VALUES
('756ac87a-f5c2-11f0-8a4f-d493900d362c', 'Senior Concept Artist', 'Game Studio Inc', 'Remote', 'full-time', 'Looking for experienced concept artist...', NULL, '$80,000 - $120,000', NULL, 'active', NULL, '2026-01-20 05:39:59', '2026-01-20 05:39:59'),
('756aca05-f5c2-11f0-8a4f-d493900d362c', '3D Character Artist', 'Animation Co', 'Los Angeles, CA', 'full-time', 'Join our animation team...', NULL, '$70,000 - $100,000', NULL, 'active', NULL, '2026-01-20 05:39:59', '2026-01-20 05:39:59'),
('756aca7f-f5c2-11f0-8a4f-d493900d362c', 'Freelance Illustrator', 'Publishing House', 'Remote', 'freelance', 'Book illustration project...', NULL, '$50/hour', NULL, 'active', NULL, '2026-01-20 05:39:59', '2026-01-20 05:39:59');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `likes`
--

CREATE TABLE `likes` (
  `id` varchar(36) NOT NULL,
  `artwork_id` varchar(36) NOT NULL,
  `user_id` varchar(36) NOT NULL,
  `username` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `likes`
--

INSERT INTO `likes` (`id`, `artwork_id`, `user_id`, `username`, `created_at`) VALUES
('46210c1e-addf-47fa-92f3-a9f857136e54', '2147483647', 'a629062f-3459-497e-befc-44414cc41b64', 'cuong123', '2026-03-15 07:44:30'),
('d924e81f-dc4c-4438-9d5a-b8acdd20b62e', '9671014196', 'a629062f-3459-497e-befc-44414cc41b64', 'cuong123', '2026-03-15 07:51:41'),
('fb17c872-26cf-4701-901c-4d522e7a6390', '9453482222', 'a629062f-3459-497e-befc-44414cc41b64', 'cuong123', '2026-03-15 07:53:04');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `reposts`
--

CREATE TABLE `reposts` (
  `id` varchar(36) NOT NULL,
  `artwork_id` varchar(36) NOT NULL,
  `user_id` varchar(36) NOT NULL,
  `username` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `saved_posts`
--

CREATE TABLE `saved_posts` (
  `id` varchar(36) NOT NULL,
  `artwork_id` varchar(36) NOT NULL,
  `user_id` varchar(36) NOT NULL,
  `username` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `saved_posts`
--

INSERT INTO `saved_posts` (`id`, `artwork_id`, `user_id`, `username`, `created_at`) VALUES
('3268c75f-c738-42f4-94d2-79b3ab57d893', '9f2af05c-5323-4272-b4d8-24dcb4dd4b83', '6f6ecbac-f971-480b-a6af-ad43f953cda1', 'vietdaito', '2026-01-26 13:16:04'),
('4c370536-ee92-427e-9b60-b113a3bd3fad', '1509363390', 'fce3f427-6748-4ca6-9c6f-437a2650cc52', 'testadmin123', '2026-01-28 11:15:47'),
('722a0c5f-c103-462b-924a-42266d407406', '3058393698', '27453b27-98cf-429a-b02b-e1bdf65700c0', 'vietvuive', '2026-01-20 10:10:00'),
('b5f421ed-19fe-4b05-8517-5c21db423104', '9f2af05c-5323-4272-b4d8-24dcb4dd4b83', '27453b27-98cf-429a-b02b-e1bdf65700c0', 'vietvuive', '2026-01-20 10:08:21'),
('cb2b70af-40f8-43e1-9e25-240e75d154ce', '3165529957', '27453b27-98cf-429a-b02b-e1bdf65700c0', 'vietvuive', '2026-01-20 10:00:18');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `users`
--

CREATE TABLE `users` (
  `id` varchar(36) NOT NULL,
  `username` text NOT NULL,
  `password` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `users`
--

INSERT INTO `users` (`id`, `username`, `password`) VALUES
('020fac13-2eb5-488d-b654-cc0912516a37', 'cuonghoakim1233', '$2b$10$Z17NIXTO3DgfF2E6R1lBWeRdSXltnWkQjSZqFjgSJ6HaG6Gcrgdui'),
('1ed51c17-f398-4608-b5b6-97dad29afff2', 'cuonghoakim123321', '$2b$10$iEJhyXPD7WSr5Sf4FPpRTOXhMYTg5eoY283DirNzXpCfW3nAWs.La'),
('27453b27-98cf-429a-b02b-e1bdf65700c0', 'vietvuive', '$2b$10$OZfm8xcadbR2x6UQXZaJE.EAMzP7DcpZ1AvmtQst1/JCYGC71L0ZW'),
('6f6ecbac-f971-480b-a6af-ad43f953cda1', 'vietdaito', '$2b$10$MZcRPDbaB0rKeMSAN1xYBeEymkSf1jSkJ35210OVHRYANWoYLKZ.6'),
('82dbfa61-3417-462c-9059-9bc94a47deeb', 'admin2', '$2b$10$mlIgOmKeKYdTEMfp6TBGLuKDluahozlZ8lGUTTlJ7YHYHNvMsTrkW'),
('869233fd-7df6-48c0-992a-b6bf655f295a', 'admin', '$2b$10$m1odsWcL7GpyZPZ/REbnLu.yv34tYtPEYY/twngYqg44Hz3C9ToLa'),
('8bebcdc1-5018-4475-ab2d-cf790d090b33', 'hoang_viet', '$2b$10$ujk/apx6RcNSNtJPHJBRwez/LoGROEfSNqxW/22LBPvKd2pdNIqm6'),
('966673d9-c8da-4ca8-b020-46bd61e1da1e', 'testadmin1233', '$2b$10$bXYXpQ.bwiL454WAGdx3husiZGDrLod2VkMyI2k7C9Y6c1HKVaMWG'),
('a3ad0877-0c5e-4893-86cb-4732313dc8d5', 'admin11', '$2b$10$skTZ/XYT4dDFx7yj11H.IuVkWF0KfMq3c1cqx5GHBdPTuPCjh0xLu'),
('a629062f-3459-497e-befc-44414cc41b64', 'cuong123', '$2b$10$Sd7POnRLMP3pL1EVezyWcuQmRPOVWFC4p7yAv4RoMCbIut/cbZEB6'),
('ab8aebe4-d7ef-4808-a5ab-27e9abb8fc79', 'admin6', '$2b$10$Ah9UDdYSExKI0UfeNZGeNeh3nKvPJwjC.xYU2wE2rWCx1yxaPUHMW'),
('acc0bf19-2719-4407-9f33-510c52b7ef8d', 'cuonghoakim123321_0078', '$2b$10$q4Pfj2qsyNu0FOesm0nfhOkF0DUYZ/Ufu.mOu76lwfwbAXahM.59K'),
('ae76c973-4e80-45cf-b00f-3cb0f836ab63', 'cuong123_0150', '$2b$10$NZj4pvM/v0gDx2pjljeJ/Om8TCw9XyVWT/WLkxV.iJjfZOc3SOfn2'),
('bcc5bb35-241d-456a-a393-08d22673a0a9', 'admin2_0003', '$2b$10$E0aL1s/bqxujehFk8.1vPeqaHb40rQxketOoqHVbBVLNa6ZYlYgX2'),
('d7c84925-1650-4b94-9cbe-166c0c053dc0', 'cuonghoakim123', '$2b$10$./G387QencTD2J5V78HIM.v1cD7bngE3pFEQaNpg6t7Z.TJNs7VRy'),
('deeb77b2-3565-464f-875f-8c2ba96b48fc', 'cuonghoakim1233_9927', '$2b$10$hS2FDIDKpHuDH8fjUZbow.XJ6/Zq8Bg59hOYGkFEUTGNw5Gm9AQD.'),
('e056440a-0a82-44c3-b137-6cbbd38fb7f1', 'admin10', '$2b$10$cZ8mMa/2VD0Fa/Sz3F5Ni.nNhzFHpY1NFzHTWZpSsPaIOqS2fQ4Pq'),
('fce3f427-6748-4ca6-9c6f-437a2650cc52', 'testadmin123', '$2b$10$pO8SzndS5lJQwPYO4kIyW.xGQqw7LJ0Vgsg2aPNCEPXDT5II1LHKm');

-- --------------------------------------------------------

--
-- Cấu trúc đóng vai cho view `v_active_artworks`
-- (See below for the actual view)
--
CREATE TABLE `v_active_artworks` (
`id` varchar(36)
,`title` varchar(255)
,`artist` varchar(255)
,`description` text
,`image_url` text
,`likes` int(11)
,`views` int(11)
,`status` varchar(50)
,`user_id` varchar(36)
,`created_at` timestamp
,`updated_at` timestamp
,`artist_name` varchar(255)
,`artist_email` varchar(255)
);

-- --------------------------------------------------------

--
-- Cấu trúc đóng vai cho view `v_published_blog_posts`
-- (See below for the actual view)
--
CREATE TABLE `v_published_blog_posts` (
`id` varchar(36)
,`title` varchar(255)
,`slug` varchar(255)
,`content` text
,`excerpt` text
,`cover_image` text
,`author_id` varchar(36)
,`status` varchar(50)
,`published_at` timestamp
,`created_at` timestamp
,`updated_at` timestamp
,`author_name` varchar(255)
);

-- --------------------------------------------------------

--
-- Cấu trúc cho view `v_active_artworks`
--
DROP TABLE IF EXISTS `v_active_artworks`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `v_active_artworks`  AS SELECT `a`.`id` AS `id`, `a`.`title` AS `title`, `a`.`artist` AS `artist`, `a`.`description` AS `description`, `a`.`image_url` AS `image_url`, `a`.`likes` AS `likes`, `a`.`views` AS `views`, `a`.`status` AS `status`, `a`.`user_id` AS `user_id`, `a`.`created_at` AS `created_at`, `a`.`updated_at` AS `updated_at`, `au`.`display_name` AS `artist_name`, `au`.`email` AS `artist_email` FROM (`artworks` `a` left join `admin_users` `au` on(`a`.`user_id` = `au`.`id`)) WHERE `a`.`status` = 'published' ORDER BY `a`.`created_at` DESC ;

-- --------------------------------------------------------

--
-- Cấu trúc cho view `v_published_blog_posts`
--
DROP TABLE IF EXISTS `v_published_blog_posts`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `v_published_blog_posts`  AS SELECT `bp`.`id` AS `id`, `bp`.`title` AS `title`, `bp`.`slug` AS `slug`, `bp`.`content` AS `content`, `bp`.`excerpt` AS `excerpt`, `bp`.`cover_image` AS `cover_image`, `bp`.`author_id` AS `author_id`, `bp`.`status` AS `status`, `bp`.`published_at` AS `published_at`, `bp`.`created_at` AS `created_at`, `bp`.`updated_at` AS `updated_at`, `au`.`display_name` AS `author_name` FROM (`blog_posts` `bp` left join `admin_users` `au` on(`bp`.`author_id` = `au`.`id`)) WHERE `bp`.`status` = 'published' ORDER BY `bp`.`published_at` DESC ;

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `admin_users`
--
ALTER TABLE `admin_users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `firebase_uid_unique` (`firebase_uid`(255)),
  ADD KEY `idx_admin_users_role` (`role`),
  ADD KEY `idx_admin_users_status` (`status`);

--
-- Chỉ mục cho bảng `artworks`
--
ALTER TABLE `artworks`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_artworks_status` (`status`),
  ADD KEY `idx_artworks_user_id` (`user_id`);

--
-- Chỉ mục cho bảng `blog_posts`
--
ALTER TABLE `blog_posts`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug_unique` (`slug`),
  ADD KEY `idx_blog_posts_status` (`status`),
  ADD KEY `idx_blog_posts_author` (`author_id`);

--
-- Chỉ mục cho bảng `comments`
--
ALTER TABLE `comments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_artwork_id` (`artwork_id`),
  ADD KEY `idx_user_id` (`user_id`);

--
-- Chỉ mục cho bảng `follows`
--
ALTER TABLE `follows`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_follow` (`follower_username`,`following_username`),
  ADD KEY `idx_follower` (`follower_username`),
  ADD KEY `idx_following` (`following_username`);

--
-- Chỉ mục cho bảng `job_listings`
--
ALTER TABLE `job_listings`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_job_listings_status` (`status`);

--
-- Chỉ mục cho bảng `likes`
--
ALTER TABLE `likes`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_like` (`artwork_id`,`user_id`);

--
-- Chỉ mục cho bảng `reposts`
--
ALTER TABLE `reposts`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_repost` (`artwork_id`,`user_id`),
  ADD KEY `idx_artwork_id` (`artwork_id`),
  ADD KEY `idx_user_id` (`user_id`);

--
-- Chỉ mục cho bảng `saved_posts`
--
ALTER TABLE `saved_posts`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_user_artwork` (`user_id`,`artwork_id`);

--
-- Chỉ mục cho bảng `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username_unique` (`username`(255));
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
