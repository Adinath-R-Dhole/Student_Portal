package com.studentportal.student;

import com.studentportal.student.api.StudentRequest;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class StudentService {

    //private final StudentRepository studentRepository;

    // 
    public StudentService() {
}

    public List<Student> getAllStudents() {
        return List.of();
    }

    public Student createStudent(StudentRequest request) {
        validateRequired(request);

   String studentId = clean(request.getStudentId());
// Skipping duplicate check since DB is disabled

        Student student = new Student();
        student.setStudentId(studentId);
        student.setFullName(clean(request.getFullName()));
        student.setEmail(cleanNullable(request.getEmail()));
        student.setPhone(cleanNullable(request.getPhone()));
        student.setBranch(clean(request.getBranch()));
        student.setCity(clean(request.getCity()));
        student.setStateName(cleanNullable(request.getStateName()));
        student.setAddress(clean(request.getAddress()));
        student.setPostalCode(cleanNullable(request.getPostalCode()));
        return student;
    }

    private void validateRequired(StudentRequest request) {
        if (isBlank(request.getStudentId())
            || isBlank(request.getFullName())
            || isBlank(request.getBranch())
            || isBlank(request.getCity())
            || isBlank(request.getAddress())) {
            throw new StudentValidationException(
                "Student ID, full name, branch, city, and address are required."
            );
        }
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }

    private String clean(String value) {
        return value.trim();
    }

    private String cleanNullable(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }
        return value.trim();
    }
}
