-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Feb 20, 2026 at 08:00 PM
-- Wersja serwera: 10.4.32-MariaDB
-- Wersja PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `mdk5lab`
--

-- --------------------------------------------------------

--
-- Struktura tabeli dla tabeli `keywords`
--

CREATE TABLE `keywords` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `keywords`
--

INSERT INTO `keywords` (`id`, `name`) VALUES
(9, '35mm'),
(1, 'analogowa'),
(11, 'C-41'),
(4, 'ciemnia'),
(2, 'czarno-białe'),
(8, 'film'),
(12, 'ilford'),
(13, 'kodak'),
(3, 'kolor'),
(6, 'krajobraz'),
(14, 'naświetlanie'),
(5, 'portret'),
(10, 'średni format'),
(7, 'street'),
(15, 'wywoływanie');

-- --------------------------------------------------------

--
-- Struktura tabeli dla tabeli `photos`
--

CREATE TABLE `photos` (
  `id` int(11) NOT NULL,
  `src` varchar(500) NOT NULL,
  `url` varchar(500) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `author` varchar(255) DEFAULT NULL,
  `tags` text DEFAULT NULL,
  `caption` varchar(255) DEFAULT NULL,
  `rotation` float DEFAULT 0,
  `post_id` int(11) DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `photos`
--

INSERT INTO `photos` (`id`, `src`, `url`, `title`, `author`, `tags`, `caption`, `rotation`, `post_id`, `created_at`) VALUES
(1, 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop', 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop', 'NAŚWIETLANIE #1', NULL, NULL, 'NAŚWIETLANIE #1', -2, 1, '2026-02-20 17:21:20'),
(2, 'https://images.unsplash.com/photo-1554048612-387768052bf7?q=80&w=2072&auto=format&fit=crop', 'https://images.unsplash.com/photo-1554048612-387768052bf7?q=80&w=2072&auto=format&fit=crop', 'WYWOŁYWANIE #42', NULL, NULL, 'WYWOŁYWANIE #42', 1, 1, '2026-02-20 17:21:20'),
(3, 'https://images.unsplash.com/photo-1629241604518-245362df5b21?q=80&w=1931&auto=format&fit=crop', 'https://images.unsplash.com/photo-1629241604518-245362df5b21?q=80&w=1931&auto=format&fit=crop', 'OBIEKTYW 50MM', NULL, NULL, 'OBIEKTYW 50MM', -1.5, 2, '2026-02-20 17:21:20'),
(4, 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1661&auto=format&fit=crop', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1661&auto=format&fit=crop', 'CIEMNIA', NULL, NULL, 'CIEMNIA', 2, 2, '2026-02-20 17:21:20'),
(6, '', '/img/gallery/img_1771609407663_335078948_zrzut_ekranu_2025_03_26_205621.png', NULL, NULL, NULL, NULL, 0, 4, '2026-02-20 18:43:27'),
(8, '', '/img/gallery/img_1771609407659_310782678_zrzut_ekranu_2025_03_26_203449.png', NULL, NULL, NULL, NULL, 0, 4, '2026-02-20 18:43:27'),
(9, '', '/img/gallery/img_1771609407661_916872573_zrzut_ekranu_2025_03_26_203619.png', NULL, NULL, NULL, NULL, 0, 4, '2026-02-20 18:43:27'),
(10, '', '/img/gallery/img_1771609407657_387476119_zrzut_ekranu_2025_02_22_193213.png', NULL, NULL, NULL, NULL, 0, 4, '2026-02-20 18:43:27');

-- --------------------------------------------------------

--
-- Struktura tabeli dla tabeli `photo_keywords`
--

CREATE TABLE `photo_keywords` (
  `photo_id` int(11) NOT NULL,
  `keyword_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `photo_keywords`
--

INSERT INTO `photo_keywords` (`photo_id`, `keyword_id`) VALUES
(1, 1),
(1, 9),
(1, 14),
(2, 1),
(2, 8),
(2, 15),
(3, 1),
(3, 7),
(3, 9),
(4, 1),
(4, 2),
(4, 4);

-- --------------------------------------------------------

--
-- Struktura tabeli dla tabeli `posts`
--

CREATE TABLE `posts` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `slug` varchar(300) DEFAULT NULL,
  `content` text DEFAULT NULL,
  `excerpt` varchar(500) DEFAULT NULL,
  `featured_image` varchar(500) DEFAULT NULL,
  `gallery_images` text DEFAULT NULL,
  `author_id` int(11) DEFAULT NULL,
  `published_at` datetime DEFAULT current_timestamp(),
  `summary` varchar(500) DEFAULT NULL,
  `category` enum('aktualnosci','galeria') DEFAULT 'aktualnosci',
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `posts`
--

INSERT INTO `posts` (`id`, `title`, `slug`, `content`, `excerpt`, `featured_image`, `gallery_images`, `author_id`, `published_at`, `summary`, `category`, `created_at`, `updated_at`) VALUES
(1, 'Warsztaty z koloru C-41', 'warsztaty-z-koloru-c-41-1', 'Ruszyły zapisy na zaawansowany kurs wywoływania w procesie C-41. Wymagana znajomość podstaw pracy w ciemni. Zapewniamy odczynniki Tetenal.', 'Zapisy na chemię C-41 otwarte. Tylko 5 miejsc.', NULL, NULL, NULL, '2026-02-20 18:31:54', 'Zapisy na chemię C-41 otwarte. Tylko 5 miejsc.', 'aktualnosci', '2026-01-25 12:00:00', '2026-02-20 18:31:54'),
(2, 'Wystawa Końcowa \"Światłocień\"', 'wystawa-koncowa-swiatlocien-2', 'Zapraszamy na wernisaż prac uczestników grupy zaawansowanej. Piątek, godzina 18:00, Sala Lustrzana MDK5.', 'Podsumowanie semestru zimowego. Wernisaż w piątek.', NULL, NULL, NULL, '2026-02-20 18:31:54', 'Podsumowanie semestru zimowego. Wernisaż w piątek.', 'aktualnosci', '2026-01-12 12:00:00', '2026-02-20 18:31:54'),
(3, 'Nowy powiększalnik w labie', 'nowy-powiekszalnik-w-labie-3', 'Dzięki wsparciu rady rodziców zakupiliśmy Durst M605. Można już rezerwować terminy na mały obrazek i średni format.', 'Durst M605 dołącza do naszego arsenału.', NULL, NULL, NULL, '2026-02-20 18:31:54', 'Durst M605 dołącza do naszego arsenału.', 'aktualnosci', '2026-01-05 12:00:00', '2026-02-20 18:31:54'),
(4, 'Tytuł', 'tytu-1771609407674', 'eweweew', 'wwewerf', '/img/gallery/img_1771609407635_964064440_img_20260124_102740.jpg', '[\"/img/gallery/img_1771609407663_335078948_zrzut_ekranu_2025_03_26_205621.png\",\"/img/gallery/img_1771609407659_310782678_zrzut_ekranu_2025_03_26_203449.png\",\"/img/gallery/img_1771609407661_916872573_zrzut_ekranu_2025_03_26_203619.png\",\"/img/gallery/img_1771609407657_387476119_zrzut_ekranu_2025_02_22_193213.png\"]', 1, '2026-02-20 18:43:00', NULL, 'galeria', '2026-02-20 18:43:27', '2026-02-20 19:05:40');

-- --------------------------------------------------------

--
-- Struktura tabeli dla tabeli `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(100) NOT NULL,
  `email` varchar(255) DEFAULT NULL,
  `password_hash` varchar(255) NOT NULL,
  `full_name` varchar(255) DEFAULT 'Redakcja',
  `role` enum('HEAD_ADMIN','ADMIN','EDITOR') DEFAULT 'EDITOR',
  `avatar` varchar(500) DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  `is_active` tinyint(1) DEFAULT 1,
  `avatar_url` varchar(500) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `email`, `password_hash`, `full_name`, `role`, `avatar`, `created_at`, `is_active`, `avatar_url`) VALUES
(1, 'admin', 'admin@mdk5.pl', '$2a$10$QdhPw3nnQFmN9PRY7Gq.VupGbwqJDu78IYXdmlotamSB6mAeoUEmu', 'Administrator', 'HEAD_ADMIN', NULL, '2026-02-20 18:34:38', 1, NULL);

-- --------------------------------------------------------

--
-- Struktura tabeli dla tabeli `user_permissions`
--

CREATE TABLE `user_permissions` (
  `user_id` int(11) NOT NULL,
  `can_create_posts` tinyint(1) DEFAULT 1,
  `can_edit_own_posts` tinyint(1) DEFAULT 1,
  `can_edit_others_posts` tinyint(1) DEFAULT 0,
  `can_delete_own_posts` tinyint(1) DEFAULT 1,
  `can_delete_others_posts` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `user_permissions`
--

INSERT INTO `user_permissions` (`user_id`, `can_create_posts`, `can_edit_own_posts`, `can_edit_others_posts`, `can_delete_own_posts`, `can_delete_others_posts`) VALUES
(1, 1, 1, 1, 1, 1);

--
-- Indeksy dla zrzutów tabel
--

--
-- Indeksy dla tabeli `keywords`
--
ALTER TABLE `keywords`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indeksy dla tabeli `photos`
--
ALTER TABLE `photos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `post_id` (`post_id`);

--
-- Indeksy dla tabeli `photo_keywords`
--
ALTER TABLE `photo_keywords`
  ADD PRIMARY KEY (`photo_id`,`keyword_id`),
  ADD KEY `keyword_id` (`keyword_id`);

--
-- Indeksy dla tabeli `posts`
--
ALTER TABLE `posts`
  ADD PRIMARY KEY (`id`);

--
-- Indeksy dla tabeli `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- Indeksy dla tabeli `user_permissions`
--
ALTER TABLE `user_permissions`
  ADD PRIMARY KEY (`user_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `keywords`
--
ALTER TABLE `keywords`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `photos`
--
ALTER TABLE `photos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `posts`
--
ALTER TABLE `posts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `photos`
--
ALTER TABLE `photos`
  ADD CONSTRAINT `photos_ibfk_1` FOREIGN KEY (`post_id`) REFERENCES `posts` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `photo_keywords`
--
ALTER TABLE `photo_keywords`
  ADD CONSTRAINT `photo_keywords_ibfk_1` FOREIGN KEY (`photo_id`) REFERENCES `photos` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `photo_keywords_ibfk_2` FOREIGN KEY (`keyword_id`) REFERENCES `keywords` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `user_permissions`
--
ALTER TABLE `user_permissions`
  ADD CONSTRAINT `user_permissions_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
