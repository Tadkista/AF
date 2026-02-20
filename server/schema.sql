-- MDK5 LAB Database Schema
CREATE DATABASE IF NOT EXISTS mdk5lab CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE mdk5lab;

-- Posts (aktualności + galeria)
CREATE TABLE IF NOT EXISTS posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT,
  summary VARCHAR(500),
  category ENUM('aktualnosci','galeria') DEFAULT 'aktualnosci',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Photos
CREATE TABLE IF NOT EXISTS photos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  src VARCHAR(500) NOT NULL,
  caption VARCHAR(255),
  rotation FLOAT DEFAULT 0,
  post_id INT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- Keywords
CREATE TABLE IF NOT EXISTS keywords (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) UNIQUE NOT NULL
) ENGINE=InnoDB;

-- Photo ↔ Keywords (M:N)
CREATE TABLE IF NOT EXISTS photo_keywords (
  photo_id INT,
  keyword_id INT,
  PRIMARY KEY (photo_id, keyword_id),
  FOREIGN KEY (photo_id) REFERENCES photos(id) ON DELETE CASCADE,
  FOREIGN KEY (keyword_id) REFERENCES keywords(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Seed: Posts
INSERT INTO posts (title, content, summary, category, created_at) VALUES
('Warsztaty z koloru C-41', 'Ruszyły zapisy na zaawansowany kurs wywoływania w procesie C-41. Wymagana znajomość podstaw pracy w ciemni. Zapewniamy odczynniki Tetenal.', 'Zapisy na chemię C-41 otwarte. Tylko 5 miejsc.', 'aktualnosci', '2026-01-25 12:00:00'),
('Wystawa Końcowa "Światłocień"', 'Zapraszamy na wernisaż prac uczestników grupy zaawansowanej. Piątek, godzina 18:00, Sala Lustrzana MDK5.', 'Podsumowanie semestru zimowego. Wernisaż w piątek.', 'aktualnosci', '2026-01-12 12:00:00'),
('Nowy powiększalnik w labie', 'Dzięki wsparciu rady rodziców zakupiliśmy Durst M605. Można już rezerwować terminy na mały obrazek i średni format.', 'Durst M605 dołącza do naszego arsenału.', 'aktualnosci', '2026-01-05 12:00:00');

-- Seed: Photos
INSERT INTO photos (src, caption, rotation, post_id) VALUES
('https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop', 'NAŚWIETLANIE #1', -2, 1),
('https://images.unsplash.com/photo-1554048612-387768052bf7?q=80&w=2072&auto=format&fit=crop', 'WYWOŁYWANIE #42', 1, 1),
('https://images.unsplash.com/photo-1629241604518-245362df5b21?q=80&w=1931&auto=format&fit=crop', 'OBIEKTYW 50MM', -1.5, 2),
('https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1661&auto=format&fit=crop', 'CIEMNIA', 2, 2);

-- Seed: Keywords
INSERT INTO keywords (name) VALUES
('analogowa'), ('czarno-białe'), ('kolor'), ('ciemnia'), ('portret'),
('krajobraz'), ('street'), ('film'), ('35mm'), ('średni format'),
('C-41'), ('ilford'), ('kodak'), ('naświetlanie'), ('wywoływanie');

-- Seed: Photo-Keyword relations
INSERT INTO photo_keywords (photo_id, keyword_id) VALUES
(1, 1), (1, 14), (1, 9),
(2, 1), (2, 15), (2, 8),
(3, 1), (3, 9), (3, 7),
(4, 1), (4, 4), (4, 2);
