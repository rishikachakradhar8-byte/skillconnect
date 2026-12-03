package com.skillconnect.auth;

import com.skillconnect.auth.controller.AuthController;
import com.skillconnect.auth.model.User;
import com.skillconnect.auth.repository.UserRepository;
import com.skillconnect.auth.security.JwtUtil;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(AuthController.class)
@Import(JwtUtil.class)
@TestPropertySource(properties = "jwt.secret=test-secret-key-test-secret-key-123456")
class AuthControllerTest {

    @Autowired MockMvc mvc;
    @MockBean UserRepository repo;

    private User student() {
        return new User(1L, "Asha", "asha@test.com", new BCryptPasswordEncoder().encode("secret123"), "STUDENT");
    }

    @Test
    void login_withCorrectCredentials_returnsToken() throws Exception {
        when(repo.findByEmail("asha@test.com")).thenReturn(Optional.of(student()));
        mvc.perform(post("/api/auth/login").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"asha@test.com\",\"password\":\"secret123\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").isNotEmpty())
                .andExpect(jsonPath("$.role").value("STUDENT"));
    }

    @Test
    void login_withWrongPassword_returns401() throws Exception {
        when(repo.findByEmail("asha@test.com")).thenReturn(Optional.of(student()));
        mvc.perform(post("/api/auth/login").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"asha@test.com\",\"password\":\"wrong-pass\"}"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void register_newStudent_returns201() throws Exception {
        when(repo.existsByEmail("new@test.com")).thenReturn(false);
        when(repo.save(any(User.class))).thenAnswer(i -> {
            User u = i.getArgument(0);
            u.setId(7L);
            return u;
        });
        mvc.perform(post("/api/auth/register").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"New\",\"email\":\"new@test.com\",\"password\":\"secret123\"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.role").value("STUDENT"));
    }

    @Test
    void register_withExistingEmail_returns409() throws Exception {
        when(repo.existsByEmail("asha@test.com")).thenReturn(true);
        mvc.perform(post("/api/auth/register").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Asha\",\"email\":\"asha@test.com\",\"password\":\"secret123\"}"))
                .andExpect(status().isConflict());
    }
}
