// ===== WEATHER APP =====

const cityInput = document.getElementById("cityInput");
const getWeatherBtn = document.getElementById("getWeatherBtn");
const weatherResult = document.getElementById("weatherResult");

// ⚠️ Replace with your own API key
const API_KEY = "YOUR_API_KEY_HERE";

getWeatherBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city === "") return;

    getWeather(city);
});

async function getWeather(city) {
    weatherResult.innerHTML = "Loading... ⏳";

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
        );

        const data = await response.json();

        if (data.cod === "404") {
            weatherResult.innerHTML = "City not found ❌";
            return;
        }

        weatherResult.innerHTML = `
            <p><strong>City:</strong> ${data.name}</p>
            <p><strong>Temp:</strong> ${data.main.temp} °C</p>
            <p><strong>Weather:</strong> ${data.weather[0].main}</p>
        `;
    } catch (error) {
        weatherResult.innerHTML = "Error fetching data ⚠️";
    }
}