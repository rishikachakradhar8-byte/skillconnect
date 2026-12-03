package com.skillconnect.enrollment.controller;

import com.skillconnect.enrollment.client.CourseClient;
import com.skillconnect.enrollment.model.Enrollment;
import com.skillconnect.enrollment.repository.EnrollmentRepository;
import com.skillconnect.enrollment.security.JwtUtil;
import io.jsonwebtoken.Claims;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/enrollments")
@CrossOrigin
public class EnrollmentController {

    public record EnrollRequest(@NotNull Long courseId) {}

    private final EnrollmentRepository repo;
    private final CourseClient courseClient;
    private final JwtUtil jwt;

    public EnrollmentController(EnrollmentRepository repo, CourseClient courseClient, JwtUtil jwt) {
        this.repo = repo;
        this.courseClient = courseClient;
        this.jwt = jwt;
    }

    /** The logged-in student enrolls in a course. */
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Enrollment enroll(@RequestHeader(value = "Authorization", required = false) String auth,
                             @Valid @RequestBody EnrollRequest req) {
        long studentId = jwt.userId(jwt.parse(auth));
        if (repo.existsByStudentIdAndCourseId(studentId, req.courseId())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "You are already enrolled in this course");
        }
        String title = courseClient.fetchTitle(req.courseId());
        return repo.save(new Enrollment(null, studentId, req.courseId(), title, LocalDate.now(), "ENROLLED"));
    }

    @GetMapping("/student/{studentId}")
    public List<Enrollment> byStudent(@RequestHeader(value = "Authorization", required = false) String auth,
                                      @PathVariable Long studentId) {
        checkAccess(auth, studentId);
        return repo.findByStudentId(studentId);
    }

    @GetMapping("/check/{studentId}/{courseId}")
    public Map<String, Boolean> isEnrolled(@RequestHeader(value = "Authorization", required = false) String auth,
                                           @PathVariable Long studentId, @PathVariable Long courseId) {
        checkAccess(auth, studentId);
        return Map.of("enrolled", repo.existsByStudentIdAndCourseId(studentId, courseId));
    }

    private void checkAccess(String auth, Long studentId) {
        Claims claims = jwt.parse(auth);
        if (!jwt.isAdmin(claims) && jwt.userId(claims) != studentId) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only view your own enrollments");
        }
    }
}
