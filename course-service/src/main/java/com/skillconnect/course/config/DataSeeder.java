package com.skillconnect.course.config;

import com.skillconnect.course.model.Course;
import com.skillconnect.course.repository.CourseRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

/** Adds a few sample courses when the table is empty. */
@Component
public class DataSeeder implements CommandLineRunner {

    private final CourseRepository repo;

    public DataSeeder(CourseRepository repo) {
        this.repo = repo;
    }

    @Override
    public void run(String... args) {
        if (repo.count() > 0) return;
        repo.save(new Course(null, "Java Fundamentals", "Backend", "Core Java, OOP and collections.", "4 weeks", "Ravi Sharma", 3000.0));
        repo.save(new Course(null, "Spring Boot Microservices", "Backend", "REST APIs, JPA and service communication.", "6 weeks", "Neha Verma", 5500.0));
        repo.save(new Course(null, "React for Beginners", "Frontend", "Components, hooks, routing and API calls.", "5 weeks", "Amit Singh", 4000.0));
        repo.save(new Course(null, "SQL and Databases", "Database", "MySQL queries, joins and design.", "3 weeks", "Priya Nair", 2500.0));
    }
}
