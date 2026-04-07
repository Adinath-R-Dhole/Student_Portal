package com.studentportal.student.api;

import com.studentportal.student.Student;
import com.studentportal.student.StudentService;
import java.util.List;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class StudentController {

    private final StudentService studentService;
    // private final JdbcTemplate jdbcTemplate;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping("/health")
    public MessageResponse health() {
        return new MessageResponse("ok");
    }

    @GetMapping("/students")
    public List<StudentResponse> getStudents() {
        return studentService.getAllStudents().stream()
            .map(StudentResponse::from)
            .toList();
    }

    @PostMapping("/students")
    public CreateStudentResponse createStudent(@RequestBody StudentRequest request) {
        Student student = studentService.createStudent(request);
        return new CreateStudentResponse("Student saved successfully.", StudentResponse.from(student));
    }
}

