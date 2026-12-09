package com.ccl.internshipportal.repository;

import com.ccl.internshipportal.Application;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.time.LocalDateTime;

public interface ApplicationRepository extends MongoRepository<Application, String> {

    // Get all applications - latest first
    List<Application> findAllByOrderByAppliedAtDesc();

    // Get applications of a particular student
    List<Application> findByStudentIdOrderByAppliedAtDesc(String studentId);

    // Get applications by Admin 1 status
    List<Application> findByAdmin1StatusOrderByAppliedAtDesc(String admin1Status);

    // Check whether student has applied within the last 30 days
    boolean existsByStudentIdAndAppliedAtAfter(
            String studentId,
            LocalDateTime cutoff
    );

}