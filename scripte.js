const apiKey = "YOUR_API_KEY";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("city");
const weatherDiv = document.getElementById("weather");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if(city === ""){
        error.textContent = "Please enter a city name.";
        weatherDiv.innerHTML = "";
        return;
    }

    getWeather(city);
});

async function getWeather(city){

    loading.textContent = "Loading...";
    error.textContent = "";
    weatherDiv.innerHTML = "";

    try{

        const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`);

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        loading.textContent = "";

        weatherDiv.innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>
            <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
            <p><strong>Weather:</strong> ${data.weather[0].description}</p>
            <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
            <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
        `;

    }
    catch(err){
        loading.textContent = "";
        error.textContent = err.message;
    }

}