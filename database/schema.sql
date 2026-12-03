-- SkillConnect database script (MySQL 8).
-- Tables are also created automatically by Spring Data JPA (ddl-auto=update),
-- so this script is only needed if you want to create them manually.

CREATE DATABASE IF NOT EXISTS skillconnect_auth;
CREATE DATABASE IF NOT EXISTS skillconnect_course;
CREATE DATABASE IF NOT EXISTS skillconnect_enrollment;

USE skillconnect_auth;
CREATE TABLE IF NOT EXISTS users (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255),
  role VARCHAR(20)
);

USE skillconnect_course;
CREATE TABLE IF NOT EXISTS courses (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  category VARCHAR(255) NOT NULL,
  description VARCHAR(1000),
  duration VARCHAR(255),
  trainer VARCHAR(255),
  fee DOUBLE
);

USE skillconnect_enrollment;
CREATE TABLE IF NOT EXISTS enrollments (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  student_id BIGINT,
  course_id BIGINT,
  course_title VARCHAR(255),
  enrollment_date DATE,
  status VARCHAR(20)
);
