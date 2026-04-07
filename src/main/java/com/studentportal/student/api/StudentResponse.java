package com.studentportal.student.api;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.studentportal.student.Student;
import java.time.LocalDateTime;

public record StudentResponse(
    @JsonProperty("student_id") String studentId,
    @JsonProperty("full_name") String fullName,
    String email,
    String phone,
    String branch,
    String city,
    @JsonProperty("state_name") String stateName,
    String address,
    @JsonProperty("postal_code") String postalCode,
    @JsonProperty("created_at") LocalDateTime createdAt
) {

    public static StudentResponse from(Student student) {
        return new StudentResponse(
            student.getStudentId(),
            student.getFullName(),
            student.getEmail(),
            student.getPhone(),
            student.getBranch(),
            student.getCity(),
            student.getStateName(),
            student.getAddress(),
            student.getPostalCode(),
            student.getCreatedAt()
        );
    }
}
