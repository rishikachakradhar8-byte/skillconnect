# SkillConnect

**Live demo:** https://sc-rishika-web.onrender.com
(Free hosting: the first load after some idle time can take 1 to 3 minutes.)

A small full-stack app where students browse and enroll in training courses and admins manage the courses.

**Stack:** React (Vite, React Router) · Spring Boot 3 microservices · Spring Data JPA · MySQL · JWT

## Architecture
```
React (5173) ──► Auth Service (8081)       skillconnect_auth
             ──► Course Service (8082)     skillconnect_course
             ──► Enrollment Service (8083) skillconnect_enrollment ──► Course Service (REST, RestClient)
```
Each service has its own database. Auth Service issues a JWT; Course and Enrollment services validate it
(shared secret in `application.properties`). Only ADMIN can add, update or delete courses.

## Features
- Student: register, login, view and search courses, view details, enroll, view My Enrollments
- Admin: login, add / update / delete / view courses
- Form validation, error and success messages, role-based pages

## Requirements
JDK 17+, Maven 3.9+, MySQL 8, Node.js 18+

## How to run
1. Start MySQL. Default credentials in each `application.properties` are `root` / `root`, change them if yours differ.
   Databases and tables are created automatically (or run `database/schema.sql`).
2. Start the three services, each in its own terminal:
   ```
   cd course-service && mvn spring-boot:run
   cd auth-service && mvn spring-boot:run
   cd enrollment-service && mvn spring-boot:run
   ```
3. Start the frontend:
   ```
   cd frontend && npm install && npm run dev
   ```
   Open http://localhost:5173
4. Admin login: `admin@skillconnect.com` / `admin123` (created on first start). Students register from the app.

## Tests
`mvn test` in each service folder. See `docs/TEST_CASES.md`.

## Docs
- API list: `docs/API.md`
- Database script: `database/schema.sql`
- Screenshots: `screenshots/`

## Project structure
```
auth-service/  course-service/  enrollment-service/  frontend/  database/  docs/  screenshots/
```

## Deployment
Deployed on Render using `render.yaml` (3 Docker web services, a static frontend and a PostgreSQL database).
On Render the three services share one PostgreSQL database. Locally each service uses its own MySQL database.
