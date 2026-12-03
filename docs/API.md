# SkillConnect API list

Protected endpoints need the header `Authorization: Bearer <token>` (token comes from login).

## Auth Service (port 8081)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | /api/auth/register | public | Register a student. Body: `name, email, password` |
| POST | /api/auth/login | public | Login. Body: `email, password`. Returns `token, id, name, email, role` |

## Course Service (port 8082)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | /api/courses | public | All courses. Optional `?search=` matches title or category |
| GET | /api/courses/{id} | public | Course details |
| POST | /api/courses | ADMIN | Add a course |
| PUT | /api/courses/{id} | ADMIN | Update a course |
| DELETE | /api/courses/{id} | ADMIN | Delete a course |

Course body: `title, category, description, duration, trainer, fee`

## Enrollment Service (port 8083)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | /api/enrollments | logged-in student | Enroll in a course. Body: `{ "courseId": 1 }`. Calls Course Service to verify the course exists |
| GET | /api/enrollments/student/{studentId} | own student or ADMIN | Enrollments of a student |
| GET | /api/enrollments/check/{studentId}/{courseId} | own student or ADMIN | Returns `{ "enrolled": true/false }` |

## Error responses
JSON with a `message` field. Codes used: 400 validation, 401 not logged in or wrong password,
403 not allowed, 404 not found, 409 duplicate (email or enrollment), 503 Course Service down.
