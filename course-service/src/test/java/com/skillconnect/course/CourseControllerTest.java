package com.skillconnect.course;

import com.skillconnect.course.controller.CourseController;
import com.skillconnect.course.model.Course;
import com.skillconnect.course.repository.CourseRepository;
import com.skillconnect.course.security.JwtUtil;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(CourseController.class)
@Import(JwtUtil.class)
@TestPropertySource(properties = "jwt.secret=test-secret-key-test-secret-key-123456")
class CourseControllerTest {

    @Autowired MockMvc mvc;
    @Autowired JwtUtil jwt;
    @MockBean CourseRepository repo;

    private Course sample() {
        return new Course(1L, "Java Fundamentals", "Backend", "Core Java", "4 weeks", "Ravi", 3000.0);
    }

    private String admin() { return "Bearer " + jwt.generate(1L, "admin@test.com", "ADMIN"); }
    private String student() { return "Bearer " + jwt.generate(2L, "stu@test.com", "STUDENT"); }

    @Test
    void getAllCourses_returnsList() throws Exception {
        when(repo.findAll()).thenReturn(List.of(sample()));
        mvc.perform(get("/api/courses"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].title").value("Java Fundamentals"));
    }

    @Test
    void getCourseById_whenMissing_returns404() throws Exception {
        when(repo.findById(99L)).thenReturn(Optional.empty());
        mvc.perform(get("/api/courses/99")).andExpect(status().isNotFound());
    }

    @Test
    void admin_canCreateCourse() throws Exception {
        when(repo.save(any(Course.class))).thenAnswer(i -> i.getArgument(0));
        mvc.perform(post("/api/courses").header("Authorization", admin())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"title\":\"React\",\"category\":\"Frontend\",\"fee\":4000}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.title").value("React"));
    }

    @Test
    void student_cannotCreateCourse() throws Exception {
        mvc.perform(post("/api/courses").header("Authorization", student())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"title\":\"React\",\"category\":\"Frontend\"}"))
                .andExpect(status().isForbidden());
    }

    @Test
    void createCourse_withBlankTitle_returns400() throws Exception {
        mvc.perform(post("/api/courses").header("Authorization", admin())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"title\":\"\",\"category\":\"Frontend\"}"))
                .andExpect(status().isBadRequest());
    }
}
