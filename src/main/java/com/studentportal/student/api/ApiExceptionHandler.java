package com.studentportal.student.api;

import com.studentportal.student.StudentConflictException;
import com.studentportal.student.StudentValidationException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class ApiExceptionHandler {

    @ExceptionHandler(StudentValidationException.class)
    public ResponseEntity<MessageResponse> handleValidation(StudentValidationException exception) {
        return ResponseEntity.badRequest().body(new MessageResponse(exception.getMessage()));
    }

    @ExceptionHandler({StudentConflictException.class, DataIntegrityViolationException.class})
    public ResponseEntity<MessageResponse> handleConflict(RuntimeException exception) {
        return ResponseEntity.status(HttpStatus.CONFLICT)
            .body(new MessageResponse("That student ID already exists."));
    }
}
