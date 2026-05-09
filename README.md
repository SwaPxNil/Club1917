# Golf Booking & Management Mobile App

This is the mobile frontend for the Golf Booking & Management System, built with Expo, React Native, and React Navigation. It provides the user-facing app for browsing golf services, managing bookings, and accessing account features.

## Features

- User authentication and session handling
- Browse and manage tee time, coach, and caddie bookings
- Booking payment flow
- Profile and account screens
- Dashboard and booking history views
- Contact and help support screens
- Push notification support through Expo notifications
- Image selection support for profile or related uploads
- API integration through a shared Axios client

## Technologies Used

- Expo
- React Native
- React Navigation
- Axios
- React Query
- AsyncStorage
- Expo Notifications
- Expo Font

## Project Structure

```text
.
├── api
├── assets
├── components
├── context
├── hooks
├── screens
├── utils
├── App.js
├── app.json
├── index.js
├── package.json
└── README.md
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the project root based on `.env.example`.

```ini
EXPO_PUBLIC_API_URL=http://192.168.1.9:5000/api
EXPO_PUBLIC_COURSE_PHONE=+9779800000000
EXPO_PUBLIC_ADMIN_EMAIL=support@golfbooking.com
```

- `EXPO_PUBLIC_API_URL`: Base API URL for the backend, including `/api`.
- `EXPO_PUBLIC_COURSE_PHONE`: Optional support phone number used in contact screens.
- `EXPO_PUBLIC_ADMIN_EMAIL`: Optional support email used in contact/help screens.

### 3. Running the App

```bash
npm start
```

You can also run platform-specific targets:

```bash
npm run android
npm run ios
npm run web
```

## Important Notes

- The app uses Expo public environment variables, so values must start with `EXPO_PUBLIC_`.
- If the API URL is not provided, the app falls back to the default value in `api/axiosInstance.js`.
- The project name in Expo is `Swapnil`.
