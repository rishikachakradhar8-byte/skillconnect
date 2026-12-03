# Test cases

Run in each service folder: `mvn test`  (14 automated API tests in total)

| Service | Test | Expected |
|---|---|---|
| Auth | login_withCorrectCredentials_returnsToken | 200 + token |
| Auth | login_withWrongPassword_returns401 | 401 |
| Auth | register_newStudent_returns201 | 201, role STUDENT |
| Auth | register_withExistingEmail_returns409 | 409 |
| Course | getAllCourses_returnsList | 200 + list |
| Course | getCourseById_whenMissing_returns404 | 404 |
| Course | admin_canCreateCourse | 201 |
| Course | student_cannotCreateCourse | 403 |
| Course | createCourse_withBlankTitle_returns400 | 400 |
| Enrollment | enroll_success_returns201 | 201, status ENROLLED |
| Enrollment | enroll_twice_returns409 | 409 |
| Enrollment | enroll_withoutLogin_returns401 | 401 |
| Enrollment | student_cannotSeeAnotherStudentsEnrollments | 403 |
| Enrollment | student_canSeeOwnEnrollments | 200 |

Form validation (frontend, checked manually): empty name, invalid email and short password on
register/login; empty title/category and negative fee on the admin form.

Test results: All 14 tests pass (BUILD SUCCESS in auth-service, course-service and enrollment-service). Screenshots are in the screenshots folder.
