-- runs once when the MySQL container starts with an empty volume
CREATE DATABASE IF NOT EXISTS StopNRestDB       CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS hotel_service_db  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS BookingsDB        CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
