# Project Report – Apollo 11 Audio Archive Explorer

## 1. Features and choices

The application covers the four main requirements:

- Browse and select audio recordings from the Apollo 11 collection.
- Play recordings directly from Internet Archive.
- Display a visual timeline with annotation markers, zoom and horizontal scrolling.
- Create, view and delete annotations with a title and comment.
- Save annotations in a database and retrieve them later.
- Jump directly to an annotation's timestamp.

A visual timeline was implemented to make it easier to locate annotated moments in long recordings.

## 2. Features not implemented

Transcription, annotation sharing and silence detection were not implemented.

These features were outside the core requirements. I chose to focus on completing the main features reliably rather than adding too many features.

## 3. Technical decisions

- **React and TypeScript:** used to build the frontend.
- **Vite:** used to run the frontend development server.
- **Bootstrap:** used for the interface.
- **Java and Spring Boot:** used to build the backend API.
- **Spring Data JPA and H2:** used to store annotations locally.

Audio files are streamed directly from Internet Archive instead of being downloaded or stored locally. The audio player uses metadata preloading to avoid waiting for the entire recording to load.

## 4. Testing long recordings

A long recording was tested to check that playback starts without downloading the entire file.

Playback, navigation and annotation positioning were also checked.

Annotations were tested after restarting the backend to verify that they remain saved.

## 5. Possible improvements

- Add transcript support.
- Allow annotations to be shared.
- Improve navigation across multiple recordings.

## 6. AI tools

ChatGPT was used as an assistance tool for understanding technical concepts, debugging, reviewing code and preparing project documentation. The implementation and technical choices were checked during development.