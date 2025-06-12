# APP2000 - Exam Submission (Group 9)

## Group Members

- Group members:
- Sharujan Shanmugalingam (7266)
- Adrian Stapnes-Forås (7260)
- Thor Haugen (7273)
- Sigurd Øvereng (7244)
- Tobias Hjellum Svennson (7268)

## About the Project

- We have worked on this fullstack project for the entire course.
- To solve the exam we have coded and designed the entire project.
- We have used usefull tools like ChatGPT, Bezkoder, W3Schools and youtube for understanding and help.

## TECHSTACK

- Frontend: React, CSS, HTML
- Backend: Spring Boot, Java
- Database: postgreSQL

### Prerequisites

- Install PostgreSQL
- Install Java and Maven
- Install Node.js and npm

### Setup for running the project

- To run the project, you need your own database.
- Need to have a database running in the background, the rest is set up to run.

--

### Setup a database

1. Create a database called "zing"
2. Create a user called "postgres" with password "<PASSWORD>" (you can use your own password)

### Establish connection between

1. Navigate to the file named "application.properties" inside the folder "src/main/resources"
2. Then copy and paste this code:

spring.datasource.url=jdbc:postgresql://localhost:5432/login_db (change "login_db" to your own database)
spring.datasource.username=postgres (your username)
spring.datasource.password=Lingam2020. (your password)
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect
spring.servlet.multipart.max-file-size=5MB
spring.servlet.multipart.max-request-size=5MB

- Before running the project for the first time change "spring.jpa.hibernate.ddl-auto=update" to "create"
- Then stop the project and change "spring.jpa.hibernate.ddl-auto=update" to "update"

### Test the connection (backend)

- In the terminal run the command "mvn spring-boot:run" or press the green play button in the top right corner of the IDE.
- The terminal should return "Tomcat started on port ......"
- The backend is now running.

### Test the connection (frontend)

- In another terminal navigate into the zingapp folder using CD and run the command "npm start"
- The terminal should return "Compiled successfully!"
- If the frontend does not take you to the page, open a browser and go to "localhost:3000"
- The frontend is now running.

- Now both the frontend and backend are running. You can test our web application.
