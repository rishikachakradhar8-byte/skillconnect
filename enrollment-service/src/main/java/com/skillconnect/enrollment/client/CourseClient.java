package com.skillconnect.enrollment.client;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

/** Calls the Course Service to check that a course exists. */
@Component
public class CourseClient {

    private final RestClient client = RestClient.create();
    private final String baseUrl;

    public CourseClient(@Value("${course.service.url}") String baseUrl) {
        this.baseUrl = baseUrl;
    }

    /** Returns the course title, or throws 404 if the course does not exist. */
    public String fetchTitle(Long courseId) {
        try {
            Map<?, ?> course = client.get()
                    .uri(baseUrl + "/api/courses/{id}", courseId)
                    .retrieve()
                    .body(Map.class);
            return String.valueOf(course.get("title"));
        } catch (HttpClientErrorException.NotFound e) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found");
        } catch (RestClientException e) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "Course service is not available");
        }
    }
}
