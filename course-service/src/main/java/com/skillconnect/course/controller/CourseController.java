package com.skillconnect.course.controller;

import com.skillconnect.course.model.Course;
import com.skillconnect.course.repository.CourseRepository;
import com.skillconnect.course.security.JwtUtil;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/courses")
@CrossOrigin
public class CourseController {

    private final CourseRepository repo;
    private final JwtUtil jwt;

    public CourseController(CourseRepository repo, JwtUtil jwt) {
        this.repo = repo;
        this.jwt = jwt;
    }

    @GetMapping
    public List<Course> getAll(@RequestParam(required = false) String search) {
        if (search == null || search.isBlank()) {
            return repo.findAll();
        }
        return repo.findByTitleContainingIgnoreCaseOrCategoryContainingIgnoreCase(search, search);
    }

    @GetMapping("/{id}")
    public Course getById(@PathVariable Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found"));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Course add(@RequestHeader(value = "Authorization", required = false) String auth,
                      @Valid @RequestBody Course course) {
        jwt.requireAdmin(auth);
        course.setId(null);
        return repo.save(course);
    }

    @PutMapping("/{id}")
    public Course update(@RequestHeader(value = "Authorization", required = false) String auth,
                         @PathVariable Long id, @Valid @RequestBody Course data) {
        jwt.requireAdmin(auth);
        Course existing = getById(id);
        existing.setTitle(data.getTitle());
        existing.setCategory(data.getCategory());
        existing.setDescription(data.getDescription());
        existing.setDuration(data.getDuration());
        existing.setTrainer(data.getTrainer());
        existing.setFee(data.getFee());
        return repo.save(existing);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@RequestHeader(value = "Authorization", required = false) String auth,
                       @PathVariable Long id) {
        jwt.requireAdmin(auth);
        if (!repo.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found");
        }
        repo.deleteById(id);
    }
}
