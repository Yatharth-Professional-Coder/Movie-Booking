# Movie Booking Application (Frontend Only)

This is a **Frontend-Only** Movie Booking Application built with ReactJS and Tailwind CSS.

## 🚀 Features

-   **No Backend Required**: All data (users, bookings, movies) is stored in your browser's `LocalStorage`.
-   **Authentication**: Register and Login functionality.
-   **Dashboard**: Browse movies, filter by city, and search.
-   **Booking Flow**: Select cinema, date, time, and book tickets.
-   **Persistence**: Data remains available even after refreshing the page (until you clear browser cache).

## 🛠️ Tech Stack

-   **ReactJS** (Vite)
-   **Tailwind CSS** (Styling)
-   **React Router DOM** (Navigation)
-   **Lucide React** (Icons)

## 📦 How to Run

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Start Development Server**
    ```bash
    npm run dev
    ```

3.  **Open in Browser**
    Visit the URL shown in the terminal (usually `http://localhost:5173` or `5174`).

## ⚠️ Note on "Backend"

This application simulates a backend using `src/utils/storageUtils.js` and `src/utils/seedData.js`.
-   **No API calls** are made to external servers.
-   **No Database** is required.
