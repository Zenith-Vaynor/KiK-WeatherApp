// Setting the scrollRestoration manually to scroll to top after every relaod. 
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}


// Setting up const for these values because these elements won't change while the app runs
const unitToggle = document.getElementById('unit-toggle'); // Selects the temp-toggle button
let currentTempC = 0; // Variable to hold the raw Celsius value
let isMetric = true;  // true = Celsius, false = Fahrenheit

// Search Section Elements
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-button'); 
const errorMessage = document.getElementById('error-message');

// Weather Display Elements
const weatherSection = document.getElementById('weather');
const cityName = document.getElementById('city-name');
const dateElement = document.getElementById('date');
const weatherIcon = document.getElementById('weather-icon');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('wind-speed');
const pressure = document.getElementById('pressure');

// API Configuration
const API_KEY = 'ddd05c131e4d4cfb8eb181624250312'; 
const API_URL = 'http://api.weatherapi.com/v1/forecast.json';

// FETCHING WEATHER FUNCTION
async function getWeather(city) {
    try { //using 'try...catch' to handle unexpected crashes much better.
        const url = `${API_URL}?key=${API_KEY}&q=${city}&days=7&aqi=yes&alerts=yes`;
        const response = await fetch(url);

        // To check if the API request failed
        if (!response.ok) {
            throw new Error('City not found'); // Manually exiting fron the 'try' block
        }

        // Convert the response to JSON (readable data)
        const data = await response.json();

        updateUI(data, city);
        updateForecast(data.forecast.forecastday);
        // Clear any error messages if successful
        errorMessage.textContent = ''; 
        
    } catch (error) {
        // If anything goes wrong , this runs:
        console.error(error);
        errorMessage.textContent = 'City not found. Please try again.';
        weatherSection.classList.add('weather-hidden'); // Hide the card again
    }
}

// UPDATE UI FUNCTION
function updateUI(data, searchedCity) {
    // 1 for Day and 0 for Night
    if (data.current.is_day === 0) {
        document.body.classList.add('night-mode');
    } else {
        document.body.classList.remove('night-mode');
    }

    const foundCity = data.location.name; // Getting the actual name
    // Checking if the found name is different from the the searched name
    if (foundCity.toLowerCase() !== searchedCity.toLowerCase()) {
        errorMessage.textContent = `Showing results for: **${foundCity}**`
    }
    else {
        errorMessage.textContent = '';
    }
    
    // Reveal the weather card
    weatherSection.classList.remove('weather-hidden');

    // Update Text Elements
    cityName.textContent = foundCity; // Updating text elements using the corrected name 
    dateElement.textContent = data.location.localtime; 
    // Save the raw Celsius value for later use
    currentTempC = data.current.temp_c;
    
    // Reset to Metric whenever a new city is searched
    isMetric = true; 
    unitToggle.textContent = "°F"; // Resetting the button text

    // Display temperature (start as Celsius)
    temperature.innerHTML = `${Math.round(currentTempC)}&deg;C`;
    description.textContent = data.current.condition.text; // Weather description
    
    // Update Details
    weatherIcon.src = `https:${data.current.condition.icon}`; // WeatherAPI returns icon URLs starting with "//", so we add "https:" 
    humidity.textContent = `${data.current.humidity}%`;
    windSpeed.textContent = `${data.current.wind_kph} km/h`;
    pressure.textContent = `${data.current.pressure_mb} hPa`;
}

// EVENT LISTENERS
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim(); // .trim() removes accidental spaces
    if (city !== '') {
        getWeather(city);
    }
});
cityInput.addEventListener('keydown', (event) => {
    if (event.code === 'Enter' || event.code === 'NumpadEnter') {
        event.preventDefault();
        const city = cityInput.value.trim();
        if (city !== '') {
            getWeather(city);
        }
    }
});

// Hamburger Menu Logic (Mobile Responsiveness)
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// UNIT TOGGLE LOGIC 

unitToggle.addEventListener('click', () => {
    if (weatherSection.classList.contains('weather-hidden')) return; // If no weather loaded yet, do nothing

    if (isMetric) { 
        // When we are in Celsius, user wants Fahrenheit
        const tempF = (currentTempC * 9/5) + 32;
        temperature.innerHTML = `${Math.round(tempF)}&deg;F`;
        unitToggle.textContent = "°C"; // Button now says "Switch back to C"
        isMetric = false;
    } else {
        // When we are in Fahrenheit, user wants Celsius or Switch back to Celsius
        temperature.innerHTML = `${Math.round(currentTempC)}&deg;C`;
        unitToggle.textContent = "°F";
        isMetric = true;
    }
});

// UPDATE FORECAST FUNCTION
function updateForecast(forecastData) {
    const forecastGrid = document.getElementById('forecast-grid');
    // Clear previous content, to prevent stacking of cards of subsequent cities
    forecastGrid.innerHTML = '';
    // Loop through 7 days
    forecastData.forEach(day => {
        const date = new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' }); // Create a simplified date (e.g. Mon, Tue)
        const cardHTML = `
            <div class="forecast-card">
                <p class="forecast-date">${date}</p>
                <img src="https:${day.day.condition.icon}" alt="icon" width="50">
                <p class="forecast-temp">
                    ${Math.round(day.day.avgtemp_c)}&deg;C
                </p>
                <p class="forecast-desc">${day.day.condition.text}</p>
            </div>
        `;

        // Insert the card into the grid
        forecastGrid.innerHTML += cardHTML;
    });
}

// FOR BACK TO TOP LOGIC
const backToTopBtn = document.getElementById('back-to-top-button');
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// AUTH SYSTEM VARIABLES

const loginCard = document.getElementById('login-card');
const signupCard = document.getElementById('signup-card');
const userProfile = document.getElementById('user-profile');
const displayUsername = document.getElementById('display-username');

const navAuthBtn = document.getElementById('authBtn');
const authSection = document.getElementById('auth-section');

const signupUsername = document.getElementById('signup-username');
const signupEmail = document.getElementById('signup-email');
const signupPass = document.getElementById('signup-password');
const loginEmail = document.getElementById('login-email');
const loginPass = document.getElementById('login-password');

const signupError = document.getElementById('signup-error');
const loginError = document.getElementById('login-error');

const emptyMessage = document.getElementById('empty-favorites-message');

// Email Validation by checking for chars '@' and '.'
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // '^' and '$' are start and end of the line, '[^\s@]+' represents characters that are not whitespace or an '@' symbol, '\.' is the literal '.'

// Encryption by Hashing, using Base64 encoding.
function encryptPassword(password) {
    return btoa(password); // 'btoa' creates a Base64 string from text, Binary to ASCII
}

// SIGNUP LOGIC

document.getElementById('signup-form').addEventListener('submit', (e) => {
    e.preventDefault(); // Stop page reload

    const username = signupUsername.value.trim();
    const email = signupEmail.value.trim();
    const password = signupPass.value;

    // Validation Checks
    if (!emailRegex.test(email)) {
        signupError.textContent = "Please enter a valid email address.";
        return;
    }
    if (password.length < 6) {
        signupError.textContent = "Password must be at least 6 characters.";
        return;
    }

    // Check if user already exists
    // We get the existing users string from storage and convert it to an Object (JSON.parse). If nothing exists yet, we create an empty object {}
    const users = JSON.parse(localStorage.getItem('weatherAppUsers')) || {};

    if (users[email]) {
        signupError.textContent = "An account with this email already exists.";
        return;
    }

    // Save User by mapping the email (key) to the user data (value)
    users[email] = {
        username: username,
        password: encryptPassword(password), // the encrypted version
        preferences: [] // To save favorite cities here later
    };

    // Save updated list back to local storage
    localStorage.setItem('weatherAppUsers', JSON.stringify(users));

    // Immediately logs in the user
    loginUser(email);
    
    // Clear form
    signupError.textContent = "";
    document.getElementById('signup-form').reset();
});

// LOGIN LOGIC

document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();

    const email = loginEmail.value.trim();
    const password = loginPass.value;

    const users = JSON.parse(localStorage.getItem('weatherAppUsers')) || {};
    const user = users[email];

    // Check if user exists
    if (!user) {
        loginError.textContent = "User not found. Please sign up.";
        return;
    }

    // Check Password
    // We encrypt the input and compare it to the stored encrypted password
    if (encryptPassword(password) !== user.password) {
        loginError.textContent = "Incorrect password.";
        return;
    }

    // If Success
    loginUser(email);
    loginError.textContent = "";
    document.getElementById('login-form').reset();
});


//  AUTH STATE MANAGEMENT

// Function to handle the "Logged In" state
function loginUser(email) {
    const users = JSON.parse(localStorage.getItem('weatherAppUsers'));
    const user = users[email];

    // Save current session
    localStorage.setItem('currentUser', email);

    // Update UI
    displayUsername.textContent = user.username;
    
    navAuthBtn.textContent = "Profile"; 
    displayUsername.textContent = user.username;
    authSection.classList.add('hidden'); 
    loginCard.classList.add('hidden');
    signupCard.classList.add('hidden');
    userProfile.classList.remove('hidden');
}

// Function to handle Logout
document.getElementById('logout-btn').addEventListener('click', () => {
    localStorage.removeItem('currentUser');
    window.location.reload(); // Reload page to reset state
});

// TOGGLE SWITCHES

document.getElementById('show-signup').addEventListener('click', () => {
    loginCard.classList.add('hidden');
    signupCard.classList.remove('hidden');
    // Clear errors
    loginError.textContent = "";
});

document.getElementById('show-login').addEventListener('click', () => {
    signupCard.classList.add('hidden');
    loginCard.classList.remove('hidden');
    // Clear errors
    signupError.textContent = "";
});

// NAVBAR BUTTON LOGIC
navAuthBtn.addEventListener('click', () => {
    const currentUserEmail = localStorage.getItem('currentUser');

    if (authSection.classList.contains('hidden')) {
        authSection.classList.remove('hidden');
    } else {
        authSection.classList.add('hidden');
        return;
    }

    if (currentUserEmail) {
        loginCard.classList.add('hidden');
        signupCard.classList.add('hidden');
        userProfile.classList.remove('hidden');
    } else {
        userProfile.classList.add('hidden');
        signupCard.classList.add('hidden');
        loginCard.classList.remove('hidden');
    }
})
