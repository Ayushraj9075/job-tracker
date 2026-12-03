# Full-Stack Job Application Tracker

A full-stack web application to track and manage job applications, built with **Spring Boot 3**, **Spring Security (JWT)**, **MySQL**, and **React (Vite)**.

## Tech Stack
- **Backend:** Java 17, Spring Boot 3, Spring Security (JWT), Spring Data JPA (Hibernate), MySQL
- **Frontend:** React, Vite, React Router, Axios

## Features
- Stateless User Authentication (Signup & Login) using JWT
- Add, view, update status, and delete job applications
- Filter applications by status (`WISHLIST`, `APPLIED`, `INTERVIEWING`, `OFFER`, `REJECTED`)
- Protected frontend routes and user-specific data isolation

## How to Run Locally

### 1. Backend Setup
1. Update MySQL credentials in `Backend/src/main/resources/application.properties`.
2. Run `JobTrackerApplication.java` (starts on `http://localhost:8080`).

### 2. Frontend Setup
```bash
cd Frontend
npm install
npm run dev