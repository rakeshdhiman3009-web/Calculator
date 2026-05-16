const apikey = "fec85659a1f5cc05e1870edad96744f6";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchcity = document.querySelector(".search input");
const searchbtn = document.querySelector(".search button");
const weather_icon = document.querySelector(".weather-icon");
const errorBox = document.querySelector(".error");
const weatherBox = document.querySelector(".weather");

async function checkWeather(city) {
    const response = await fetch(apiurl + city + `&appid=${apikey}`);

    // ❌ City not found
    if (response.status == 404) {
        errorBox.style.display = "block";
        weatherBox.style.display = "none";
        return;
    }

    // ❌ other API errors
    if (!response.ok) {
        errorBox.style.display = "block";
        weatherBox.style.display = "none";
        return;
    }

    // ✅ valid response
    const data = await response.json();

    console.log(data);

    errorBox.style.display = "none";
    weatherBox.style.display = "block";

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = Math.round(data.wind.speed) + " km/h";

    const weatherType = data.weather[0].main;

    if (weatherType === "Clouds") {
        weather_icon.src = "clouds.png";
    } 
    else if (weatherType === "Clear") {
        weather_icon.src = "clear.png";
    } 
    else if (weatherType === "Rain") {
        weather_icon.src = "rain.png";
    } 
    else if (weatherType === "Drizzle") {
        weather_icon.src = "drizzle.png";
    } 
    else if (weatherType === "Mist") {
        weather_icon.src = "mist.png";
    } 
    else if (weatherType === "Haze") {
        weather_icon.src = "haze.png";
    }
}

// ✅ Event listener OUTSIDE function
searchbtn.addEventListener("click", () => {
    checkWeather(searchcity.value);
});