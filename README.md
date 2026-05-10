# WeatherApp ☁️

A responsive weather dashboard built using HTML, CSS, and JavaScript that provides real-time weather information and a 7-day forecast for cities around the world using the free WeatherAPI service.

The application includes:
- Live weather search
- 7-day weather forecasting
- Celsius/Fahrenheit conversion
- Day/Night dynamic theme switching
- Login & Signup system using Local Storage
- Mobile responsive navigation
- Smooth UI interactions

---

# Features

## Real-Time Weather Search

Search for any city worldwide and instantly receive:
- Current temperature
- Weather conditions
- Humidity
- Wind speed
- Atmospheric pressure
- Weather icons
- Local time

---

# 7-Day Forecast

The app dynamically generates a complete 7-day weather forecast including:
- Daily temperatures
- Weather conditions
- Forecast icons
- Weekday labels

Forecast cards are generated dynamically using JavaScript after fetching API data.

---

# Temperature Unit Toggle

Users can switch between:
- Celsius (°C)
- Fahrenheit (°F)

The application performs real-time temperature conversion without requiring additional API requests.

---

# Dynamic Day/Night Mode

The interface automatically changes appearance based on whether it is currently:
- Daytime
- Nighttime

This is determined using live API weather data.

---

# Authentication System

The app includes a lightweight frontend authentication system using browser local storage.

## Features
- User Signup
- User Login
- Session persistence
- Password encoding using Base64
- Email validation
- User profile display
- Logout functionality

## Validation Includes
- Duplicate account prevention
- Email format verification
- Minimum password length

---

# Mobile Responsive Design

The application is optimized for:
- Desktop devices
- Tablets
- Mobile phones

Includes:
- Hamburger navigation menu
- Responsive layouts
- Smooth scrolling
- Back-to-top button

---

# Technologies Used

## Frontend
- HTML5
- CSS3
- JavaScript (Vanilla JS)

## API
- WeatherAPI

## Browser Features
- LocalStorage
- Fetch API
- DOM Manipulation

---

# Project Structure

```text
weather-app/
│
├── index.html
├── style.css
├── script.js
└── README.md
