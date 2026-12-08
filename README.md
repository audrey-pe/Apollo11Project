# Apollo 11 – Audio Archive Explorer

## Description

A web application to browse, listen to and annotate Apollo 11 audio recordings.

Features:
- Browse and play recordings.
- Navigate using a visual timeline with zoom.
- Create annotations with a title and comment.
- View saved annotations and jump to their timestamps.

## Technologies

- **Frontend:** React, TypeScript, Vite, Bootstrap, npm.
- **Backend:** Java, Spring Boot, Spring Data JPA.
- **Database:** H2.

## Installation

Requirements: Java JDK, Node.js, npm and Maven.

Clone the repository:

```bash
git clone <repository-url>
cd <project-folder>
```

### Start the backend

```bash
cd backend
mvn spring-boot:run
```

### Start the frontend (in a second terminal)

```bash
cd frontend
npm install
npm run dev
```

Open the application at http://localhost:5173.

## Audio recordings

Recordings are streamed from [Internet Archive](https://archive.org/details/Apollo11Audio). They are not included in the repository. An internet connection is required.

## Data

Annotations are saved locally in an H2 database and remain available after restarting the backend.

## Tests

Suggested functional tests are listed in `TESTS.md`.