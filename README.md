# Golf Management Dashboard

This is the web admin dashboard for the Golf Booking & Management System. It is built with Vite, React, React Router, and Tailwind CSS, and it provides separate admin experiences for course admins and super admins.

## Features

- Role-based authentication flow
- Course admin dashboard pages for bookings, coaches, caddies, lessons, tee times, and profile management
- Super admin pages for courses, course admins, activity logs, dashboard summaries, and profile management
- Shared admin layout and navigation
- API integration through a reusable client
- Responsive UI built with Tailwind CSS

## Technologies Used

- Vite
- React
- React Router
- Axios
- React Icons
- Tailwind CSS

## Project Structure

```text
.
├── src
│   ├── api
│   ├── components
│   ├── context
│   ├── pages
│   └── ...
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the project root if you want to override the default API URL.

```ini
VITE_API_BASE_URL=http://localhost:5000/api
```

- `VITE_API_BASE_URL`: Base backend URL used by the dashboard API client.

### 3. Running the App

```bash
npm run dev
```

Other available scripts:

```bash
npm run build
npm run preview
```

## Important Notes

- If `VITE_API_BASE_URL` is not set, the dashboard falls back to `http://localhost:5000/api`.
- The app uses protected routes for course admin and super admin areas.
