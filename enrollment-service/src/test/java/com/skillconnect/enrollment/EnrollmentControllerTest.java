package com.skillconnect.enrollment;

import com.skillconnect.enrollment.client.CourseClient;
import com.skillconnect.enrollment.controller.EnrollmentController;
import com.skillconnect.enrollment.model.Enrollment;
import com.skillconnect.enrollment.repository.EnrollmentRepository;
import com.skillconnect.enrollment.security.JwtUtil;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(EnrollmentController.class)
@Import(JwtUtil.class)
@TestPropertySource(properties = {
        "jwt.secret=test-secret-key-test-secret-key-123456",
        "course.service.url=http://localhost:8082"})
class EnrollmentControllerTest {

    @Autowired MockMvc mvc;
    @Autowired JwtUtil jwt;
    @MockBean EnrollmentRepository repo;
    @MockBean CourseClient courseClient;

    private String token(long id) { return "Bearer " + jwt.generate(id, "stu@test.com", "STUDENT"); }

    @Test
    void enroll_success_returns201() throws Exception {
        when(repo.existsByStudentIdAndCourseId(5L, 1L)).thenReturn(false);
        when(courseClient.fetchTitle(1L)).thenReturn("Java Fundamentals");
        when(repo.save(any(Enrollment.class))).thenAnswer(i -> i.getArgument(0));
        mvc.perform(post("/api/enrollments").header("Authorization", token(5))
                        .contentType(MediaType.APPLICATION_JSON).content("{\"courseId\":1}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value("ENROLLED"))
                .andExpect(jsonPath("$.courseTitle").value("Java Fundamentals"));
    }

    @Test
    void enroll_twice_returns409() throws Exception {
        when(repo.existsByStudentIdAndCourseId(5L, 1L)).thenReturn(true);
        mvc.perform(post("/api/enrollments").header("Authorization", token(5))
                        .contentType(MediaType.APPLICATION_JSON).content("{\"courseId\":1}"))
                .andExpect(status().isConflict());
    }

    @Test
    void enroll_withoutLogin_returns401() throws Exception {
        mvc.perform(post("/api/enrollments")
                        .contentType(MediaType.APPLICATION_JSON).content("{\"courseId\":1}"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void student_cannotSeeAnotherStudentsEnrollments() throws Exception {
        mvc.perform(get("/api/enrollments/student/9").header("Authorization", token(5)))
                .andExpect(status().isForbidden());
    }

    @Test
    void student_canSeeOwnEnrollments() throws Exception {
        when(repo.findByStudentId(5L)).thenReturn(List.of(new Enrollment(1L, 5L, 1L, "Java", null, "ENROLLED")));
        mvc.perform(get("/api/enrollments/student/5").header("Authorization", token(5)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].courseTitle").value("Java"));
    }
}
