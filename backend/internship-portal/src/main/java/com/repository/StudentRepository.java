package com.ccl.internshipportal.repository;

import com.ccl.internshipportal.Student;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface StudentRepository extends MongoRepository<Student, String> {
}