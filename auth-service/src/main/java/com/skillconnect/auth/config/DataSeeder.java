package com.skillconnect.auth.config;

import com.skillconnect.auth.model.User;
import com.skillconnect.auth.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

/** Creates a default admin (admin@skillconnect.com / admin123) on first start. */
@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository repo;

    public DataSeeder(UserRepository repo) {
        this.repo = repo;
    }

    @Override
    public void run(String... args) {
        if (!repo.existsByEmail("admin@skillconnect.com")) {
            repo.save(new User(null, "Admin", "admin@skillconnect.com",
                    new BCryptPasswordEncoder().encode("admin123"), "ADMIN"));
        }
    }
}
