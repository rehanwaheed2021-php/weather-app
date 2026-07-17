const apiKey = "2294a43b71ebe11e682b125dd86ee6cd";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("city");
const weatherDiv = document.getElementById("weather");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

// Search when button is clicked
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city === "") {
        error.textContent = "Please enter a city name.";
        weatherDiv.innerHTML = "";
        return;
    }

    getWeather(city);
});

// Search when Enter key is pressed
cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        searchBtn.click();
    }
});

async function getWeather(city) {

    loading.textContent = "Loading...";
    error.textContent = "";
    weatherDiv.innerHTML = "";

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
            throw new Error("City not found.");
        }

        const data = await response.json();

        loading.textContent = "";

        weatherDiv.innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>
            <p><strong>🌡 Temperature:</strong> ${data.main.temp} °C</p>
            <p><strong>🤗 Feels Like:</strong> ${data.main.feels_like} °C</p>
            <p><strong>☁ Weather:</strong> ${data.weather[0].main}</p>
            <p><strong>📝 Description:</strong> ${data.weather[0].description}</p>
            <p><strong>💧 Humidity:</strong> ${data.main.humidity}%</p>
            <p><strong>💨 Wind Speed:</strong> ${data.wind.speed} m/s</p>
            <p><strong>🌍 Pressure:</strong> ${data.main.pressure} hPa</p>
        `;

    } catch (err) {
        loading.textContent = "";
        error.textContent = err.message;
    }
}