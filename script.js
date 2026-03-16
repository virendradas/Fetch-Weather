async function getWeather(cityName) {

    let city = cityName || document.getElementById("city").value;

    let apiKey = "b9562619922c2deb7fff33bf572796cc";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    let response = await fetch(url);
    let data = await response.json();

    document.getElementById("cityName").innerText = data.name;
    document.getElementById("temp").innerText = data.main.temp + " °C";
    document.getElementById("weather").innerText = "Weather: " + data.weather[0].main;
    document.getElementById("humidity").innerText = "Humidity: " + data.main.humidity + "%";
    document.getElementById("wind").innerText = "Wind Speed: " + data.wind.speed + " km/h";

}

window.onload = function () {
    getWeather("Mumbai");
}

document.getElementById("city").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        getWeather();
    }
});