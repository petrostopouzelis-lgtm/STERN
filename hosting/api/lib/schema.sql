-- Created by /admin/install.php; {prefix} is table_prefix from config.php.

-- News posts, jobs, internships and edited care services, both languages in one row.
CREATE TABLE IF NOT EXISTS {prefix}items (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  type ENUM('news', 'jobs', 'internships', 'care') NOT NULL,
  slug VARCHAR(80) NOT NULL,
  image VARCHAR(255) NOT NULL,
  hidden TINYINT(1) NOT NULL DEFAULT 0,
  mock TINYINT(1) NOT NULL DEFAULT 0,
  author VARCHAR(120) NOT NULL DEFAULT '',
  item_date DATE NULL,
  contact_name VARCHAR(120) NOT NULL DEFAULT '',
  contact_phone VARCHAR(60) NOT NULL DEFAULT '',
  contact_email VARCHAR(190) NOT NULL DEFAULT '',
  de_title VARCHAR(200) NOT NULL,
  de_excerpt TEXT NOT NULL,
  de_lead TEXT NOT NULL,
  de_body MEDIUMTEXT NOT NULL,
  en_title VARCHAR(200) NOT NULL,
  en_excerpt TEXT NOT NULL,
  en_lead TEXT NOT NULL,
  en_body MEDIUMTEXT NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY type_slug (type, slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- The website's switches, e.g. service_pages. A missing one has its start value.
CREATE TABLE IF NOT EXISTS {prefix}settings (
  name VARCHAR(60) NOT NULL PRIMARY KEY,
  value VARCHAR(190) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS {prefix}users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(60) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  UNIQUE KEY username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Failed logins of the last day, to slow down guessing. The address is stored hashed.
CREATE TABLE IF NOT EXISTS {prefix}login_failures (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  ip_hash CHAR(64) NOT NULL,
  failed_at INT UNSIGNED NOT NULL,
  KEY ip_time (ip_hash, failed_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
