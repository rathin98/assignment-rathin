# Restaurant Staff Scheduling System

A containerized, full-stack scheduling system built with PHP, React, and MySQL. 

## Features
- **Staff Management**: View, add, and manage staff members with specific roles (e.g., Server, Cook, Manager).
- **Shift Scheduling**: Create shifts with specified dates, times, and roles.
- **Assign Shifts**: Easily assign unassigned shifts to staff members who have the matching required role.
- **Modern UI**: A responsive, premium, and highly interactive user interface utilizing glassmorphism and modern CSS techniques.

## Requirements
- Docker and Docker Compose (or Docker Desktop)
- Node.js (only if running frontend locally without Docker)

## Setup & Running the Application

This project is fully containerized for easy setup.

1. **Clone the repository** (or extract the zip):
   ```bash
   git clone <repo-url>
   cd Assignment
   ```

2. **Start the application** using Docker Compose:
   ```bash
   docker-compose up -d --build
   ```

3. **Access the Application**:
   - **Frontend UI**: [http://localhost:5173](http://localhost:5173)
   - **Backend API**: [http://localhost:8000/api](http://localhost:8000/api)

*Note: The frontend is powered by Vite. The first startup might take a few moments as npm dependencies are installed inside the frontend container and the database initializes its schema.*

## Architecture & Approach

For more detailed information, please refer to the specific component READMEs:
- [Backend README](./backend/README.md)
- [Frontend README](./frontend/README.md)

- **Backend (PHP + MySQL)**:
  - Chosen for its simplicity and direct match to the assignment preferences.
  - Implements a custom lightweight API Router (`public/index.php`) and controllers to avoid the heavy overhead of large frameworks, keeping it fast and focused on functional requirements.
  - Uses PDO for secure database interactions, protecting against SQL injection.
- **Frontend (React + Vite)**:
  - Uses React for a reactive component-based UI. Vite is used for rapid development and optimized builds.
  - Styled with Vanilla CSS utilizing CSS Variables, flex/grid layouts, and animations. The design is explicitly styled to be "premium" and engaging as per web app best practices.
- **Containerization**:
  - `docker-compose.yml` orchestrates three services: `db` (MySQL), `backend` (PHP/Apache), and `frontend` (Node/Vite).

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/staff` | Retrieve all staff members |
| `POST` | `/api/staff` | Create a new staff member |
| `GET` | `/api/shifts` | Retrieve all scheduled shifts |
| `POST` | `/api/shifts` | Create a new shift |
| `PUT` | `/api/shifts/{id}/assign` | Assign a shift to a specific staff member (`staff_id`) |

## Known Limitations & Tradeoffs
1. **Simplified Authentication**: To focus on the core scheduling functionality as requested, there is no User Authentication/Authorization layer implemented.
2. **Date & Time Handling**: The frontend relies on native HTML5 date/time inputs. In a production app, a library like `date-fns` or `dayjs` combined with a custom date picker might provide better cross-browser consistency.
3. **Unit Tests**: A foundational PHPUnit testing structure is included (`tests/StaffTest.php`) to demonstrate capability. Full unit and integration coverage would typically require a dedicated testing database and test factories, which were omitted for time.

## Evaluation Criteria Met
- **Code Quality & Structure**: Separated logic into clear directories (`Controllers`, `Models`, `components`, `services`).
- **Readability**: Used semantic HTML/JSX, clean modern CSS, and well-structured object-oriented PHP classes.
- **Containerization**: Single command startup (`docker-compose up`).

---
Developed as a Take-Home Assignment.
