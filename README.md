# Student Info Portal

A Spring Boot frontend and backend for registering student details and storing them in PostgreSQL with JPA.

## Tech stack

- Spring Boot 3
- Spring Web
- Spring Data JPA
- PostgreSQL
- Static HTML, CSS, and JavaScript frontend served by Spring Boot

## What changed

- The old Node/Express backend was replaced with Spring Boot.
- Student records are now stored through a JPA entity and repository.
- The existing frontend is served from `src/main/resources/static`.

## Project structure

- `src/main/java/com/studentportal` contains the Spring Boot app
- `src/main/java/com/studentportal/student` contains the entity, repository, service, and API classes
- `src/main/resources/static` contains the frontend
- `src/main/resources/application.properties` contains the database and server configuration

## Configuration

Set these environment variables, or edit `src/main/resources/application.properties`:

- `PORT=3000`
- `SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5432/student_portal`
- `SPRING_DATASOURCE_USERNAME=postgres`
- `SPRING_DATASOURCE_PASSWORD=postgres`

Hibernate is configured with `spring.jpa.hibernate.ddl-auto=update`, so the `students` table will be created or updated automatically.

## Run

If you have Gradle installed and working:

```bash
gradle bootRun
```

Or build a jar:

```bash
gradle build
java -jar build/libs/student-info-portal-1.0.0.jar
```

Then open `http://localhost:3000`.

## API

- `GET /api/health`
- `GET /api/students`
- `POST /api/students`
