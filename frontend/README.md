# Restaurant Staff Scheduling System - Frontend

This is the frontend component of the Restaurant Staff Scheduling System. It is a single-page application built using React and Vite, styled with modern CSS features for a premium, glassmorphic design.

## Tech Stack
- **Framework**: React
- **Build Tool**: Vite
- **Styling**: Vanilla CSS (CSS Variables, Flexbox, Grid, Glassmorphism, Animations)

## Directory Structure
- `src/components/` - Reusable React components (e.g., `ShiftCard`, `StaffCard`, `Modal`).
- `src/services/` - API interaction logic to communicate with the backend.
- `src/App.jsx` - Main application entry point and layout.
- `src/index.css` - Global styles and design system variables.

## Running Locally (Standalone)

While the recommended way to run this application is via Docker (see the root `README.md`), you can also run the frontend independently:

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Ensure the backend API is running at `http://localhost:8000/api`. If you change the backend port, you may need to update the API base URL in the frontend configuration/services.

## Design
The UI emphasizes a sleek, modern aesthetic using CSS-based glassmorphism, responsive grids, and subtle interactive animations to improve user engagement and overall experience.
