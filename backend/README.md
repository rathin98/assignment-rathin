# Restaurant Staff Scheduling System - Backend

This is the backend component of the Restaurant Staff Scheduling System. It provides a RESTful API to manage staff and shifts, built with vanilla PHP and MySQL to remain lightweight and focused.

## Tech Stack
- **Language**: PHP (8.x)
- **Database**: MySQL
- **Testing**: PHPUnit

## Architecture & Structure
The backend implements a custom lightweight API Router without relying on heavy frameworks.
- `public/index.php` - The entry point and router for all API requests.
- `src/Controllers/` - Request handlers (e.g., `StaffController`, `ShiftController`).
- `src/Models/` - Data models and business logic (e.g., `Staff`, `Shift`).
- `tests/` - PHPUnit test cases.
- `init.sql` - Database schema initialization script.

## Database Schema
The database (`scheduling_system`) consists of two main tables:

### `staff`
- `id`: INT (Primary Key)
- `name`: VARCHAR (Not Null)
- `role`: VARCHAR (Not Null)
- `phone_number`: VARCHAR
- `created_at`: TIMESTAMP

### `shifts`
- `id`: INT (Primary Key)
- `day`: DATE (Not Null)
- `start_time`: TIME (Not Null)
- `end_time`: TIME (Not Null)
- `assigned_role`: VARCHAR (Not Null)
- `staff_id`: INT (Foreign Key -> staff.id, Nullable)
- `created_at`: TIMESTAMP

## Running Locally (Standalone)
The recommended way to run the backend is via Docker (see the root `README.md`). To run it standalone:

1. Setup a MySQL server and run the `init.sql` script.
2. Configure database credentials in your PHP environment or directly within the connection logic.
3. Start the built-in PHP server:
   ```bash
   php -S localhost:8000 -t public
   ```

## Running Tests
To run the PHPUnit test suite:
```bash
./phpunit tests/
```
