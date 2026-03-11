const apiKey = "61078d432d384875b65102604261103";

function getWeather() {

let city = document.getElementById("cityInput").value;

let url =
"http://api.weatherapi.com/v1/current.json?key=" +
apiKey +
"&q=" +
city +
"&aqi=no";

let xhr = new XMLHttpRequest();

xhr.open("GET", url, true);

xhr.onreadystatechange = function () {

if (xhr.readyState === 4 && xhr.status === 200) {

let data = JSON.parse(xhr.responseText);

let weather = data.current.condition.text.toLowerCase();

document.getElementById("city").innerHTML =
data.location.name;

document.getElementById("temp").innerHTML =
"Temperature: " + data.current.temp_c + " °C";

document.getElementById("desc").innerHTML =
data.current.condition.text;

document.getElementById("humidity").innerHTML =
"Humidity: " + data.current.humidity + "%";

document.getElementById("wind").innerHTML =
"Wind Speed: " + data.current.wind_kph + " km/h";

/* Weather Icon */

document.getElementById("icon").src =
"https:" + data.current.condition.icon;

/* Dynamic Background */

let body = document.getElementById("body");

/* Remove previous weather classes */

body.classList.remove("clear","clouds","rain","snow","thunderstorm");

/* Detect weather condition */

if(weather.includes("cloud"))
{
body.classList.add("clouds");
}

else if(weather.includes("rain") || weather.includes("drizzle"))
{
body.classList.add("rain");
}

else if(weather.includes("snow") || weather.includes("ice"))
{
body.classList.add("snow");
}

else if(weather.includes("thunder") || weather.includes("storm"))
{
body.classList.add("thunderstorm");
}

else
{
body.classList.add("clear");
}

}

else if (xhr.readyState === 4) {
alert("City not found");
}

};

xhr.send();

}