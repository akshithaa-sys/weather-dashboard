const apiKey = "5f97ef6399654becc1fd0e1a802ee943";

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {

    const city = document.getElementById("cityInput").value;

    const apiUrl =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    document.getElementById("loading").style.display =
    "block";

    fetch(apiUrl)

        .then(response => response.json())

        .then(data => {

            document.getElementById("errorMessage").innerText =
            "";

            document.getElementById("loading").style.display =
            "none";

            document.getElementById("cityName").innerText =
            data.name;

            document.getElementById("temperature").innerText =
            `Temperature: ${data.main.temp}°C`;

            document.getElementById("description").innerText =
            `Weather: ${data.weather[0].description}`;

            document.getElementById("humidity").innerText =
            `Humidity: ${data.main.humidity}%`;

            document.getElementById("wind").innerText =
            `Wind Speed: ${data.wind.speed} km/h`;

            const now = new Date();

document.getElementById("dateTime").innerText =
now.toLocaleString();

            // Weather Icon
            const iconCode = data.weather[0].icon;

            const iconUrl =
            `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

            document.getElementById("weatherIcon").src =
            iconUrl;

           const weatherMain = data.weather[0].main;

if (weatherMain === "Clear") {
    document.body.style.backgroundImage =
    "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb')";
}

else if (weatherMain === "Clouds") {
    document.body.style.backgroundImage =
    "url('https://images.unsplash.com/photo-1534088568595-a066f410bcda')";
}

else if (weatherMain === "Rain") {
    document.body.style.backgroundImage =
    "url('https://images.unsplash.com/photo-1515694346937-94d85e41e6f0')";
}

else if (
    weatherMain === "Haze" ||
    weatherMain === "Mist" ||
    weatherMain === "Smoke"
) {
    document.body.style.backgroundImage =
    "url('https://images.unsplash.com/photo-1485236715568-ddc5ee6ca227')";
}

else {
    document.body.style.background =
    "linear-gradient(to right, #4facfe, #00f2fe)";
}

        })

        .catch(error => {
            document.getElementById("loading").style.display =
            "none";
             document.getElementById("errorMessage").innerText =
             "Invalid city name!";
        });

});
const cityInput = document.getElementById("cityInput");

cityInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        searchBtn.click();
    }

}); 